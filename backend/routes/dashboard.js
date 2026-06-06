const express = require('express');
const { RFQ } = require('../models/RFQ');
const Vendor = require('../models/Vendor');
const { PurchaseOrder } = require('../models/PurchaseOrder');
const { Invoice } = require('../models/Invoice');
const Approval = require('../models/Approval');
const { Quotation } = require('../models/Quotation');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { Op, fn, col, literal } = require('sequelize');
const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', protect, async (req, res) => {
  try {
    const [
      totalVendors,
      activeRFQs,
      pendingApprovals,
      totalPOs,
      totalInvoices,
      totalQuotations
    ] = await Promise.all([
      Vendor.count(),
      RFQ.count({ where: { status: 'published' } }),
      Approval.count({ where: { status: 'pending' } }),
      PurchaseOrder.count(),
      Invoice.count(),
      Quotation.count()
    ]);

    // Revenue calculation
    const revenueResult = await Invoice.sum('totalAmount', { where: { status: 'paid' } });
    const totalRevenue = revenueResult || 0;

    // Recent POs
    const recentPOs = await PurchaseOrder.findAll({
      include: [{ model: Vendor, as: 'vendor', attributes: ['name', 'company'] }],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    // Recent invoices
    const recentInvoices = await Invoice.findAll({
      include: [{ model: Vendor, as: 'vendor', attributes: ['name', 'company'] }],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await PurchaseOrder.findAll({
      attributes: [
        [fn('strftime', '%Y-%m', col('createdAt')), '_id'],
        [fn('COUNT', col('id')), 'count'],
        [fn('SUM', col('totalAmount')), 'total']
      ],
      where: { createdAt: { [Op.gte]: sixMonthsAgo } },
      group: [fn('strftime', '%Y-%m', col('createdAt'))],
      order: [[fn('strftime', '%Y-%m', col('createdAt')), 'ASC']],
      raw: true
    });

    res.json({
      stats: {
        totalVendors,
        activeRFQs,
        pendingApprovals,
        totalPOs,
        totalInvoices,
        totalQuotations,
        totalRevenue
      },
      recentPOs,
      recentInvoices,
      monthlyTrends
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
