const { sequelize } = require('../models');

async function migrate() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    // Sync all models - use { force: true } to drop and recreate tables
    await sequelize.sync({ alter: true });
    console.log('All tables created/updated successfully.');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exit(1);
  }
}

migrate();
