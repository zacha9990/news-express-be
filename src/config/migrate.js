const sequelize = require('./database');
const { User } = require('../models');

async function runMigrations() {
  try {
    // Sync all models
    await sequelize.sync({ force: false });
    console.log('Database migration completed successfully.');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await sequelize.close();
  }
}

if (require.main === module) {
  runMigrations();
}

module.exports = runMigrations;