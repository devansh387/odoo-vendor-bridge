const express = require('express');
const { Invoice, InvoiceItem } = require('../models/Invoice');
const { PurchaseOrder, POItem } = require('../models/PurchaseOrder');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const { generateInvoicePDF } = require('../utils/pdfGenerator');
const { sendInvoiceEmail } = require('../utils/emailService');
const sequelize = require('../db');
const router = express.Router();

// GET /api/invoices
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (status) where.status = status;

    if (req.user.role === 'vendor') {
      const vendor = await Vendor.findOne({ where: { userId: req.user.id } });
      if (vendor) where.vendorId = vendor.id;
    }

    const offset = (page - 1) * limit;
    const { rows: invoices, count: total } = await Invoice.findAndCountAll({
      where,
      include: [
        { model: Vendor, as: 'vendor', attributes: ['name', 'company', 'email'] },
        { model: PurchaseOrder, as: 'purchaseOrder', attributes: ['poNumber'] },
        { model: User, as: 'creator', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ invoices, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/invoices/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: Vendor, as: 'vendor', attributes: ['name', 'company', 'email', 'phone', 'gstNumber', 'addressStreet', 'addressCity', 'addressState'] },
        { model: PurchaseOrder, as: 'purchaseOrder', attributes: ['poNumber'] },
        { model: User, as: 'creator', attributes: ['name', 'email'] },
        { model: InvoiceItem, as: 'items' }
      ]
    });

    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/invoices
router.post('/', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { purchaseOrderId, dueDate } = req.body;

    const po = await PurchaseOrder.findByPk(purchaseOrderId, {
      include: [
        { model: Vendor, as: 'vendor' },
        { model: POItem, as: 'items' }
      ]
    });
    if (!po) return res.status(404).json({ message: 'Purchase order not found' });

    // Generate invoice number - use max to avoid conflicts
    const lastInv = await Invoice.findOne({ order: [['createdAt', 'DESC']] });
    let nextNum = 1;
    if (lastInv && lastInv.invoiceNumber) {
      const match = lastInv.invoiceNumber.match(/INV-(\d+)/);
      if (match) nextNum = parseInt(match[1]) + 1;
    }
    const invoiceNumber = `INV-${String(nextNum).padStart(5, '0')}`;

    const invoice = await Invoice.create({
      invoiceNumber,
      purchaseOrderId,
      vendorId: po.vendorId,
      subtotal: po.subtotal,
      taxRate: po.taxRate,
      taxAmount: po.taxAmount,
      totalAmount: po.totalAmount,
      dueDate,
      createdBy: req.user.id
    }, { transaction: t });

    // Create invoice items from PO items
    if (po.items && po.items.length > 0) {
      const invItems = po.items.map(item => ({
        invoiceId: invoice.id,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice
      }));
      await InvoiceItem.bulkCreate(invItems, { transaction: t });
    }

    await t.commit();
    await logActivity(req.user.id, 'create', 'invoice', `Invoice generated: ${invoiceNumber}`);

    res.status(201).json(invoice);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
});

// GET /api/invoices/:id/pdf
router.get('/:id/pdf', protect, async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: Vendor, as: 'vendor' },
        { model: InvoiceItem, as: 'items' }
      ]
    });
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    const pdfBuffer = await generateInvoicePDF(invoice.toJSON(), invoice.vendor.toJSON());

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${invoice.invoiceNumber}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/invoices/:id/email
router.post('/:id/email', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: Vendor, as: 'vendor' },
        { model: InvoiceItem, as: 'items' }
      ]
    });
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    const pdfBuffer = await generateInvoicePDF(invoice.toJSON(), invoice.vendor.toJSON());

    await sendInvoiceEmail(
      invoice.vendor.email,
      `Invoice ${invoice.invoiceNumber} - VendorBridge`,
      {
        invoiceNumber: invoice.invoiceNumber,
        vendorName: invoice.vendor.name,
        totalAmount: invoice.totalAmount.toFixed(2),
        dueDate: invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'N/A'
      },
      pdfBuffer
    );

    await invoice.update({ emailSentAt: new Date(), status: 'sent' });
    await logActivity(req.user.id, 'email', 'invoice', `Invoice emailed: ${invoice.invoiceNumber}`);

    res.json({ message: 'Invoice sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
