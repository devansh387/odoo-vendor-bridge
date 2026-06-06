const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Invoice = sequelize.define('Invoice', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  invoiceNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  purchaseOrderId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'purchase_orders', key: 'id' }
  },
  vendorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'vendors', key: 'id' }
  },
  subtotal: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  taxRate: {
    type: DataTypes.FLOAT,
    defaultValue: 18
  },
  taxAmount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('generated', 'sent', 'paid', 'overdue', 'cancelled'),
    defaultValue: 'generated'
  },
  dueDate: {
    type: DataTypes.DATE
  },
  paidAt: {
    type: DataTypes.DATE
  },
  emailSentAt: {
    type: DataTypes.DATE
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  }
}, {
  timestamps: true,
  tableName: 'invoices'
});

const InvoiceItem = sequelize.define('InvoiceItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  invoiceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'invoices', key: 'id' }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  unitPrice: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  timestamps: false,
  tableName: 'invoice_items'
});

module.exports = { Invoice, InvoiceItem };
