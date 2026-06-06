const express = require('express');
const ActivityLog = require('../models/ActivityLog');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const router = express.Router();

// GET /api/activity-logs
router.get('/', protect, async (req, res) => {
  try {
    const { module, page = 1, limit = 20 } = req.query;
    const where = {};

    if (module) where.module = module;

    // Non-admins see only their own logs
    if (req.user.role !== 'admin') {
      where.userId = req.user.id;
    }

    const offset = (page - 1) * limit;
    const { rows: logs, count: total } = await ActivityLog.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['name', 'email', 'role'] }],
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset
    });

    res.json({ logs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
