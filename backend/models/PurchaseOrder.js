const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const PurchaseOrder = sequelize.define('PurchaseOrder', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  poNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  rfqId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'rfqs', key: 'id' }
  },
  quotationId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'quotations', key: 'id' }
  },
  vendorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'vendors', key: 'id' }
  },
  approvalId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'approvals', key: 'id' }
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
    type: DataTypes.ENUM('generated', 'sent', 'acknowledged', 'completed', 'cancelled'),
    defaultValue: 'generated'
  },
  deliveryDate: {
    type: DataTypes.DATE
  },
  terms: {
    type: DataTypes.TEXT
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  }
}, {
  timestamps: true,
  tableName: 'purchase_orders'
});

const POItem = sequelize.define('POItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  purchaseOrderId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'purchase_orders', key: 'id' }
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
  tableName: 'po_items'
});

module.exports = { PurchaseOrder, POItem };
