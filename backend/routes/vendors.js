const express = require('express');
const { Op } = require('sequelize');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const router = express.Router();

// GET /api/vendors
router.get('/', protect, async (req, res) => {
  try {
    const { status, category, search, page = 1, limit = 10 } = req.query;
    const where = {};

    if (status) where.status = status;
    if (category) where.category = category;
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { company: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;
    const { rows: vendors, count: total } = await Vendor.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ vendors, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/vendors/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }]
    });
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/vendors
router.post('/', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const { name, email, phone, company, gstNumber, category, status, address } = req.body;
    const vendor = await Vendor.create({
      name, email, phone, company, gstNumber, category, status,
      addressStreet: address?.street,
      addressCity: address?.city,
      addressState: address?.state,
      addressZipCode: address?.zipCode,
      addressCountry: address?.country || 'India',
      createdBy: req.user.id
    });
    await logActivity(req.user.id, 'create', 'vendor', `Vendor created: ${vendor.name}`);
    res.status(201).json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/vendors/:id
router.put('/:id', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

    const { name, email, phone, company, gstNumber, category, status, address } = req.body;
    await vendor.update({
      name, email, phone, company, gstNumber, category, status,
      addressStreet: address?.street,
      addressCity: address?.city,
      addressState: address?.state,
      addressZipCode: address?.zipCode,
      addressCountry: address?.country
    });

    await logActivity(req.user.id, 'update', 'vendor', `Vendor updated: ${vendor.name}`);
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/vendors/:id
router.delete('/:id', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

    const sequelize = require('../db');
    const { RFQVendor } = require('../models/RFQ');
    const { Quotation, QuotationItem } = require('../models/Quotation');
    const { PurchaseOrder, POItem } = require('../models/PurchaseOrder');
    const { Invoice, InvoiceItem } = require('../models/Invoice');
    const Approval = require('../models/Approval');

    const t = await sequelize.transaction();
    try {
      // Delete invoice items & invoices
      const invoices = await Invoice.findAll({ where: { vendorId: vendor.id } });
      for (const inv of invoices) {
        await InvoiceItem.destroy({ where: { invoiceId: inv.id }, transaction: t });
      }
      await Invoice.destroy({ where: { vendorId: vendor.id }, transaction: t });

      // Delete PO items & POs
      const pos = await PurchaseOrder.findAll({ where: { vendorId: vendor.id } });
      for (const po of pos) {
        await POItem.destroy({ where: { purchaseOrderId: po.id }, transaction: t });
      }
      await PurchaseOrder.destroy({ where: { vendorId: vendor.id }, transaction: t });

      // Delete approvals for this vendor's quotations
      const quotations = await Quotation.findAll({ where: { vendorId: vendor.id } });
      const quotationIds = quotations.map(q => q.id);
      if (quotationIds.length > 0) {
        await Approval.destroy({ where: { quotationId: quotationIds }, transaction: t });
        for (const q of quotations) {
          await QuotationItem.destroy({ where: { quotationId: q.id }, transaction: t });
        }
        await Quotation.destroy({ where: { vendorId: vendor.id }, transaction: t });
      }

      // Remove from RFQ assignments
      await RFQVendor.destroy({ where: { vendorId: vendor.id }, transaction: t });

      // Delete vendor
      await vendor.destroy({ transaction: t });
      await t.commit();

      await logActivity(req.user.id, 'delete', 'vendor', `Vendor deleted: ${vendor.name}`);
      res.json({ message: 'Vendor deleted successfully' });
    } catch (err) {
      await t.rollback();
      throw err;
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
