const User = require('../models/User');
const sequelize = require('../db');
const bcrypt = require('bcryptjs');

async function fix() {
  await sequelize.authenticate();
  const user = await User.findOne({ where: { email: 'shahdevansh387@gmail.com' } });
  if (user) {
    console.log('Found user:', user.email);
    console.log('Password hash:', user.password.substring(0, 20) + '...');
    
    // Reset password to 'devansh123'
    const newHash = await bcrypt.hash('devansh123', 12);
    await User.update({ password: newHash }, { where: { id: user.id } });
    console.log('Password reset to: devansh123');
    
    // Verify
    const updated = await User.findOne({ where: { email: 'shahdevansh387@gmail.com' } });
    const match = await bcrypt.compare('devansh123', updated.password);
    console.log('Verify match:', match);
  } else {
    console.log('User not found');
  }
  process.exit(0);
}
fix();
