const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Approval = sequelize.define('Approval', {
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
  rfqId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'rfqs', key: 'id' }
  },
  requestedBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  approver: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending'
  },
  remarks: {
    type: DataTypes.TEXT
  },
  approvedAt: {
    type: DataTypes.DATE
  },
  rejectedAt: {
    type: DataTypes.DATE
  }
}, {
  timestamps: true,
  tableName: 'approvals'
});

module.exports = Approval;
