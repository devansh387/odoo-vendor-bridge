const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Vendor = sequelize.define('Vendor', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  company: {
    type: DataTypes.STRING,
    allowNull: false
  },
  gstNumber: {
    type: DataTypes.STRING
  },
  category: {
    type: DataTypes.ENUM('IT Services', 'Hardware', 'Software', 'Office Supplies', 'Logistics', 'Consulting', 'Other'),
    defaultValue: 'Other'
  },
  addressStreet: { type: DataTypes.STRING },
  addressCity: { type: DataTypes.STRING },
  addressState: { type: DataTypes.STRING },
  addressZipCode: { type: DataTypes.STRING },
  addressCountry: { type: DataTypes.STRING, defaultValue: 'India' },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'blacklisted', 'pending'),
    defaultValue: 'pending'
  },
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    validate: { min: 0, max: 5 }
  },
  totalOrders: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  userId: {
    type: DataTypes.UUID,
    references: { model: 'users', key: 'id' }
  },
  createdBy: {
    type: DataTypes.UUID,
    references: { model: 'users', key: 'id' }
  }
}, {
  timestamps: true,
  tableName: 'vendors'
});

module.exports = Vendor;
