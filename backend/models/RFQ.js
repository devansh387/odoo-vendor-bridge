const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const RFQ = sequelize.define('RFQ', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  rfqNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  deadline: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'closed', 'cancelled'),
    defaultValue: 'draft'
  },
  quotationsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  }
}, {
  timestamps: true,
  tableName: 'rfqs'
});

// RFQ Items table
const RFQItem = sequelize.define('RFQItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  rfqId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'rfqs', key: 'id' }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 }
  },
  unit: {
    type: DataTypes.STRING,
    defaultValue: 'pcs'
  },
  estimatedPrice: {
    type: DataTypes.FLOAT
  }
}, {
  timestamps: false,
  tableName: 'rfq_items'
});

// RFQ-Vendor junction table
const RFQVendor = sequelize.define('RFQVendor', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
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
  }
}, {
  timestamps: false,
  tableName: 'rfq_vendors'
});

module.exports = { RFQ, RFQItem, RFQVendor };
