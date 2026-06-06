const express = require('express');
const Approval = require('../models/Approval');
const { Quotation } = require('../models/Quotation');
const { RFQ } = require('../models/RFQ');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { logActivity } = require('../utils/logger');
const router = express.Router();

// GET /api/approvals
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (status) where.status = status;

    // Managers see only their approvals
    if (req.user.role === 'manager') {
      where.approver = req.user.id;
    }

    const offset = (page - 1) * limit;
    const { rows: approvals, count: total } = await Approval.findAndCountAll({
      where,
      include: [
        { model: Quotation, as: 'quotation', attributes: ['quotationNumber', 'totalAmount'] },
        { model: RFQ, as: 'rfq', attributes: ['title', 'rfqNumber'] },
        { model: User, as: 'requester', attributes: ['name'] },
        { model: User, as: 'approverUser', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ approvals, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/approvals
router.post('/', protect, authorize('admin', 'procurement_officer'), async (req, res) => {
  try {
    const { quotation: quotationId, rfq: rfqId, approver } = req.body;

    const approval = await Approval.create({
      quotationId,
      rfqId,
      requestedBy: req.user.id,
      approver
    });

    await Quotation.update({ status: 'under_review' }, { where: { id: quotationId } });
    await logActivity(req.user.id, 'create', 'approval', `Approval requested for quotation`);

    res.status(201).json(approval);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/approvals/:id/approve
router.put('/:id/approve', protect, authorize('manager', 'admin'), async (req, res) => {
  try {
    const approval = await Approval.findByPk(req.params.id);
    if (!approval) return res.status(404).json({ message: 'Approval not found' });

    await approval.update({
      status: 'approved',
      remarks: req.body.remarks,
      approvedAt: new Date()
    });

    await Quotation.update({ status: 'accepted' }, { where: { id: approval.quotationId } });
    await logActivity(req.user.id, 'approve', 'approval', `Quotation approved`);

    res.json(approval);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/approvals/:id/reject
router.put('/:id/reject', protect, authorize('manager', 'admin'), async (req, res) => {
  try {
    const approval = await Approval.findByPk(req.params.id);
    if (!approval) return res.status(404).json({ message: 'Approval not found' });

    await approval.update({
      status: 'rejected',
      remarks: req.body.remarks,
      rejectedAt: new Date()
    });

    await Quotation.update({ status: 'rejected' }, { where: { id: approval.quotationId } });
    await logActivity(req.user.id, 'reject', 'approval', `Quotation rejected`);

    res.json(approval);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
