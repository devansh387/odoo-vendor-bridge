const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const ActivityLog = sequelize.define('ActivityLog', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  module: {
    type: DataTypes.ENUM('auth', 'vendor', 'rfq', 'quotation', 'approval', 'purchase_order', 'invoice'),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  metadata: {
    type: DataTypes.JSON
  }
}, {
  timestamps: true,
  tableName: 'activity_logs'
});

module.exports = ActivityLog;
