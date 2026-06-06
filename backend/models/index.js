const sequelize = require('../db');
const User = require('./User');
const Vendor = require('./Vendor');
const { RFQ, RFQItem, RFQVendor } = require('./RFQ');
const { Quotation, QuotationItem } = require('./Quotation');
const Approval = require('./Approval');
const { PurchaseOrder, POItem } = require('./PurchaseOrder');
const { Invoice, InvoiceItem } = require('./Invoice');
const ActivityLog = require('./ActivityLog');

// ===== Associations =====

// User - Vendor
User.hasOne(Vendor, { foreignKey: 'userId', as: 'vendorProfile' });
Vendor.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Vendor.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

// RFQ - User (creator)
User.hasMany(RFQ, { foreignKey: 'createdBy' });
RFQ.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

// RFQ - Items
RFQ.hasMany(RFQItem, { foreignKey: 'rfqId', as: 'items', onDelete: 'CASCADE' });
RFQItem.belongsTo(RFQ, { foreignKey: 'rfqId' });

// RFQ - Vendors (many-to-many)
RFQ.belongsToMany(Vendor, { through: RFQVendor, foreignKey: 'rfqId', as: 'vendors' });
Vendor.belongsToMany(RFQ, { through: RFQVendor, foreignKey: 'vendorId', as: 'rfqs' });

// Quotation associations
RFQ.hasMany(Quotation, { foreignKey: 'rfqId', as: 'quotations' });
Quotation.belongsTo(RFQ, { foreignKey: 'rfqId', as: 'rfq' });
Vendor.hasMany(Quotation, { foreignKey: 'vendorId' });
Quotation.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });
User.hasMany(Quotation, { foreignKey: 'submittedBy' });
Quotation.belongsTo(User, { foreignKey: 'submittedBy', as: 'submitter' });

// Quotation - Items
Quotation.hasMany(QuotationItem, { foreignKey: 'quotationId', as: 'items', onDelete: 'CASCADE' });
QuotationItem.belongsTo(Quotation, { foreignKey: 'quotationId' });

// Approval associations
Quotation.hasMany(Approval, { foreignKey: 'quotationId' });
Approval.belongsTo(Quotation, { foreignKey: 'quotationId', as: 'quotation' });
RFQ.hasMany(Approval, { foreignKey: 'rfqId' });
Approval.belongsTo(RFQ, { foreignKey: 'rfqId', as: 'rfq' });
User.hasMany(Approval, { foreignKey: 'requestedBy', as: 'approvalRequests' });
Approval.belongsTo(User, { foreignKey: 'requestedBy', as: 'requester' });
Approval.belongsTo(User, { foreignKey: 'approver', as: 'approverUser' });

// Purchase Order associations
PurchaseOrder.belongsTo(RFQ, { foreignKey: 'rfqId', as: 'rfq' });
PurchaseOrder.belongsTo(Quotation, { foreignKey: 'quotationId', as: 'quotation' });
PurchaseOrder.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });
PurchaseOrder.belongsTo(Approval, { foreignKey: 'approvalId', as: 'approval' });
PurchaseOrder.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
PurchaseOrder.hasMany(POItem, { foreignKey: 'purchaseOrderId', as: 'items', onDelete: 'CASCADE' });
POItem.belongsTo(PurchaseOrder, { foreignKey: 'purchaseOrderId' });

// Invoice associations
Invoice.belongsTo(PurchaseOrder, { foreignKey: 'purchaseOrderId', as: 'purchaseOrder' });
Invoice.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });
Invoice.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId', as: 'items', onDelete: 'CASCADE' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId' });

// Activity Log
User.hasMany(ActivityLog, { foreignKey: 'userId' });
ActivityLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Vendor,
  RFQ,
  RFQItem,
  RFQVendor,
  Quotation,
  QuotationItem,
  Approval,
  PurchaseOrder,
  POItem,
  Invoice,
  InvoiceItem,
  ActivityLog
};
