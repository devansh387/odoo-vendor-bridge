const axios = require('axios');

async function test() {
  try {
    // Login as admin
    const login = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@vendorbridge.com', password: 'admin123'
    });
    const token = login.data.token;

    // Get vendors
    const vendors = await axios.get('http://localhost:5000/api/vendors', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const vendorId = vendors.data.vendors[vendors.data.vendors.length - 1].id;
    console.log('Deleting vendor:', vendorId);

    // Delete last vendor
    const del = await axios.delete(`http://localhost:5000/api/vendors/${vendorId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Delete result:', del.data);
  } catch (e) {
    console.error('Error:', e.response?.data || e.message);
  }
  process.exit(0);
}
test();
