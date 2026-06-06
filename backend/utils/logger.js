const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, module, description, metadata = {}) => {
  try {
    await ActivityLog.create({
      userId,
      action,
      module,
      description,
      metadata
    });
  } catch (error) {
    console.error('Activity log error:', error.message);
  }
};

module.exports = { logActivity };
