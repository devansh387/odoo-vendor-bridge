const express = require('express');
const { Quotation, QuotationItem } = require('../models/Quotation');
const { RFQ } = require('../models/RFQ');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const sequelize = require('../db');
const router = express.Router();

// GET /api/quotations
router.get('/', protect, async (req, res) => {
  try {
    const { rfq, status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (rfq) where.rfqId = rfq;
    if (status) where.status = status;

    // Vendors can only see their own quotations
    if (req.user.role === 'vendor') {
      const vendor = await Vendor.findOne({ where: { userId: req.user.id } });
      if (vendor) where.vendorId = vendor.id;
    }

    const offset = (page - 1) * limit;
    const { rows: quotations, count: total } = await Quotation.findAndCountAll({
      where,
      include: [
        { model: RFQ, as: 'rfq', attributes: ['title', 'rfqNumber'] },
        { model: Vendor, as: 'vendor', attributes: ['name', 'company'] },
        { model: User, as: 'submitter', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ quotations, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/quotations/compare/:rfqId
router.get('/compare/:rfqId', protect, async (req, res) => {
  try {
    const quotations = await Quotation.findAll({
      where: { rfqId: req.params.rfqId },
      include: [
        { model: Vendor, as: 'vendor', attributes: ['name', 'company', 'rating'] },
        { model: QuotationItem, as: 'items' }
      ],
      order: [['totalAmount', 'ASC']]
    });

    const rfq = await RFQ.findByPk(req.params.rfqId);

    res.json({ rfq, quotations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/quotations
router.post('/', protect, authorize('vendor'), async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const vendor = await Vendor.findOne({ where: { userId: req.user.id } });
    if (!vendor) return res.status(400).json({ message: 'Vendor profile not found' });

    const { rfq: rfqId, items, totalAmount, deliveryTimeline, notes } = req.body;

    // Generate quotation number
    const lastQt = await Quotation.findOne({ order: [['createdAt', 'DESC']] });
    let nextNum = 1;
    if (lastQt && lastQt.quotationNumber) {
      const match = lastQt.quotationNumber.match(/QT-(\d+)/);
      if (match) nextNum = parseInt(match[1]) + 1;
    }
    const quotationNumber = `QT-${String(nextNum).padStart(5, '0')}`;

    const quotation = await Quotation.create({
      quotationNumber,
      rfqId,
      vendorId: vendor.id,
      totalAmount,
      deliveryTimeline,
      notes,
      submittedBy: req.user.id
    }, { transaction: t });

    // Create items
    if (items && items.length > 0) {
      const qItems = items.map(item => ({ ...item, quotationId: quotation.id }));
      await QuotationItem.bulkCreate(qItems, { transaction: t });
    }

    // Update RFQ quotation count
    await RFQ.increment('quotationsCount', { where: { id: rfqId }, transaction: t });

    await t.commit();
    await logActivity(req.user.id, 'create', 'quotation', `Quotation submitted: ${quotationNumber}`);

    res.status(201).json(quotation);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/quotations/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const quotation = await Quotation.findByPk(req.params.id);
    if (!quotation) return res.status(404).json({ message: 'Quotation not found' });

    await quotation.update(req.body);
    await logActivity(req.user.id, 'update', 'quotation', `Quotation updated: ${quotation.quotationNumber}`);

    res.json(quotation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
