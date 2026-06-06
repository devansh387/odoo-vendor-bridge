const express = require('express');
const { Op } = require('sequelize');
const { RFQ, RFQItem, RFQVendor } = require('../models/RFQ');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const sequelize = require('../db');
const router = express.Router();

// GET /api/rfqs
router.get('/', protect, async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const where = {};

    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { rfqNumber: { [Op.like]: `%${search}%` } }
      ];
    }

    // Vendors can only see RFQs assigned to them
    let vendorFilter = null;
    if (req.user.role === 'vendor') {
      const vendor = await Vendor.findOne({ where: { userId: req.user.id } });
      if (vendor) {
        vendorFilter = vendor.id;
      }
    }

    const offset = (page - 1) * limit;

    let queryOptions = {
      where,
      include: [
        { model: Vendor, as: 'vendors', attributes: ['id', 'name', 'company'], through: { attributes: [] } },
        { model: User, as: 'creator', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset,
      distinct: true
    };

    if (vendorFilter) {
      queryOptions.include[0].where = { id: vendorFilter };
    }

    const { rows: rfqs, count: total } = await RFQ.findAndCountAll(queryOptions);

    res.json({ rfqs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/rfqs/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const rfq = await RFQ.findByPk(req.params.id, {
      include: [
        { model: Vendor, as: 'vendors', attributes: ['id', 'name', 'company', 'email'], through: { attributes: [] } },
        { model: User, as: 'creator', attributes: ['name', 'email'] },
        { model: RFQItem, as: 'items' }
      ]
    });
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });
    res.json(rfq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/rfqs
router.post('/', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { title, description, deadline, items, vendors } = req.body;

    // Generate RFQ number
    const lastRfq = await RFQ.findOne({ order: [['createdAt', 'DESC']] });
    let nextNum = 1;
    if (lastRfq && lastRfq.rfqNumber) {
      const match = lastRfq.rfqNumber.match(/RFQ-(\d+)/);
      if (match) nextNum = parseInt(match[1]) + 1;
    }
    const rfqNumber = `RFQ-${String(nextNum).padStart(5, '0')}`;

    const rfq = await RFQ.create({
      rfqNumber, title, description, deadline, createdBy: req.user.id
    }, { transaction: t });

    // Create items
    if (items && items.length > 0) {
      const rfqItems = items.map(item => ({ ...item, rfqId: rfq.id }));
      await RFQItem.bulkCreate(rfqItems, { transaction: t });
    }

    // Assign vendors
    if (vendors && vendors.length > 0) {
      const rfqVendors = vendors.map(vendorId => ({ rfqId: rfq.id, vendorId }));
      await RFQVendor.bulkCreate(rfqVendors, { transaction: t });
    }

    await t.commit();
    await logActivity(req.user.id, 'create', 'rfq', `RFQ created: ${title}`);

    // Fetch the full RFQ with associations
    const fullRFQ = await RFQ.findByPk(rfq.id, {
      include: [
        { model: Vendor, as: 'vendors', through: { attributes: [] } },
        { model: RFQItem, as: 'items' }
      ]
    });

    res.status(201).json(fullRFQ);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/rfqs/:id
router.put('/:id', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const rfq = await RFQ.findByPk(req.params.id);
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });

    const { title, description, deadline, items, vendors, status } = req.body;

    await rfq.update({ title, description, deadline, status }, { transaction: t });

    // Update items
    if (items) {
      await RFQItem.destroy({ where: { rfqId: rfq.id }, transaction: t });
      const rfqItems = items.map(item => ({ ...item, rfqId: rfq.id }));
      await RFQItem.bulkCreate(rfqItems, { transaction: t });
    }

    // Update vendors
    if (vendors) {
      await RFQVendor.destroy({ where: { rfqId: rfq.id }, transaction: t });
      const rfqVendors = vendors.map(vendorId => ({ rfqId: rfq.id, vendorId }));
      await RFQVendor.bulkCreate(rfqVendors, { transaction: t });
    }

    await t.commit();
    await logActivity(req.user.id, 'update', 'rfq', `RFQ updated: ${rfq.title}`);

    const fullRFQ = await RFQ.findByPk(rfq.id, {
      include: [
        { model: Vendor, as: 'vendors', through: { attributes: [] } },
        { model: RFQItem, as: 'items' }
      ]
    });

    res.json(fullRFQ);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/rfqs/:id/publish
router.put('/:id/publish', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const rfq = await RFQ.findByPk(req.params.id);
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });

    await rfq.update({ status: 'published' });
    await logActivity(req.user.id, 'publish', 'rfq', `RFQ published: ${rfq.rfqNumber}`);

    res.json(rfq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
