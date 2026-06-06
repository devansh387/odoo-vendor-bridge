const User = require('../models/User');
const sequelize = require('../db');

async function test() {
  await sequelize.authenticate();
  const u = await User.findOne({ where: { email: 'admin@vendorbridge.com' } });
  console.log('Found:', u?.email);
  console.log('Password starts with $2a:', u?.password?.startsWith('$2a'));
  console.log('Password length:', u?.password?.length);
  const match = await u.comparePassword('admin123');
  console.log('Password match:', match);
  process.exit(0);
}
test();
