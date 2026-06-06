const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Quotation = sequelize.define('Quotation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  quotationNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  rfqId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'rfqs', key: 'id' }
  },
  vendorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'vendors', key: 'id' }
  },
  totalAmount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  deliveryTimeline: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  validUntil: {
    type: DataTypes.DATE
  },
  notes: {
    type: DataTypes.TEXT
  },
  status: {
    type: DataTypes.ENUM('submitted', 'under_review', 'accepted', 'rejected'),
    defaultValue: 'submitted'
  },
  submittedBy: {
    type: DataTypes.UUID,
    references: { model: 'users', key: 'id' }
  }
}, {
  timestamps: true,
  tableName: 'quotations'
});

const QuotationItem = sequelize.define('QuotationItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  quotationId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'quotations', key: 'id' }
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
  },
  deliveryDays: {
    type: DataTypes.INTEGER
  }
}, {
  timestamps: false,
  tableName: 'quotation_items'
});

module.exports = { Quotation, QuotationItem };
