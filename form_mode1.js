// models/user_model.js
const { DataTypes } = require('sequelize');
const db = require('../config/db');

const User = db.define('User', {
  firstname: { type: DataTypes.STRING, allowNull: false },
  lastname: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING, allowNull: false }
});

module.exports = User;

// Sync the table
User.sync({ alter: true }).then(() => {
  console.log("✅ User table created/updated.");
});
