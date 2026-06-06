const express = require('express');
const { PurchaseOrder, POItem } = require('../models/PurchaseOrder');
const { Quotation, QuotationItem } = require('../models/Quotation');
const { RFQ } = require('../models/RFQ');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const sequelize = require('../db');
const router = express.Router();

// GET /api/purchase-orders
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (status) where.status = status;

    // Vendors see only their POs
    if (req.user.role === 'vendor') {
      const vendor = await Vendor.findOne({ where: { userId: req.user.id } });
      if (vendor) where.vendorId = vendor.id;
    }

    const offset = (page - 1) * limit;
    const { rows: orders, count: total } = await PurchaseOrder.findAndCountAll({
      where,
      include: [
        { model: Vendor, as: 'vendor', attributes: ['name', 'company'] },
        { model: RFQ, as: 'rfq', attributes: ['title', 'rfqNumber'] },
        { model: User, as: 'creator', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ orders, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/purchase-orders/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await PurchaseOrder.findByPk(req.params.id, {
      include: [
        { model: Vendor, as: 'vendor', attributes: ['name', 'company', 'email', 'phone', 'gstNumber', 'addressStreet', 'addressCity', 'addressState'] },
        { model: RFQ, as: 'rfq', attributes: ['title', 'rfqNumber'] },
        { model: User, as: 'creator', attributes: ['name', 'email'] },
        { model: POItem, as: 'items' }
      ]
    });

    if (!order) return res.status(404).json({ message: 'Purchase order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/purchase-orders
router.post('/', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { quotationId, approvalId, deliveryDate, terms } = req.body;

    const quotation = await Quotation.findByPk(quotationId, {
      include: [
        { model: Vendor, as: 'vendor' },
        { model: QuotationItem, as: 'items' }
      ]
    });
    if (!quotation) return res.status(404).json({ message: 'Quotation not found' });

    const subtotal = quotation.totalAmount;
    const taxRate = 18;
    const taxAmount = subtotal * (taxRate / 100);
    const totalAmount = subtotal + taxAmount;

    // Generate PO number
    const lastPo = await PurchaseOrder.findOne({ order: [['createdAt', 'DESC']] });
    let nextNum = 1;
    if (lastPo && lastPo.poNumber) {
      const match = lastPo.poNumber.match(/PO-(\d+)/);
      if (match) nextNum = parseInt(match[1]) + 1;
    }
    const poNumber = `PO-${String(nextNum).padStart(5, '0')}`;

    const po = await PurchaseOrder.create({
      poNumber,
      rfqId: quotation.rfqId,
      quotationId,
      vendorId: quotation.vendorId,
      approvalId,
      subtotal,
      taxRate,
      taxAmount,
      totalAmount,
      deliveryDate,
      terms,
      createdBy: req.user.id
    }, { transaction: t });

    // Create PO items from quotation items
    if (quotation.items && quotation.items.length > 0) {
      const poItems = quotation.items.map(item => ({
        purchaseOrderId: po.id,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice
      }));
      await POItem.bulkCreate(poItems, { transaction: t });
    }

    // Update vendor total orders
    await Vendor.increment('totalOrders', { where: { id: quotation.vendorId }, transaction: t });

    await t.commit();
    await logActivity(req.user.id, 'create', 'purchase_order', `PO generated: ${poNumber}`);

    res.status(201).json(po);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/purchase-orders/:id/status
router.put('/:id/status', protect, async (req, res) => {
  try {
    const order = await PurchaseOrder.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: 'Purchase order not found' });

    await order.update({ status: req.body.status });
    await logActivity(req.user.id, 'update', 'purchase_order', `PO status updated: ${order.poNumber}`);

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
