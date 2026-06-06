const http = require('http');

function request(method, path, token, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = 'Bearer ' + token;
    if (body) headers['Content-Length'] = Buffer.byteLength(data);

    const req = http.request({ hostname: 'localhost', port: 5000, path, method, headers }, res => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(b) }); }
        catch { resolve({ status: res.statusCode, data: b }); }
      });
    });
    req.on('error', reject);
    if (body) req.write(data);
    req.end();
  });
}

async function main() {
  // Login
  const login = await request('POST', '/api/auth/login', null, { email: 'admin@vendorbridge.com', password: 'admin123' });
  const token = login.data.token;
  console.log('1. Login:', login.status === 200 ? 'OK' : 'FAIL');

  // Create RFQ
  const rfq = await request('POST', '/api/rfqs', token, {
    title: 'Test RFQ', description: 'Test', deadline: '2026-08-01',
    items: [{ name: 'Test Item', quantity: 5, unit: 'pcs', estimatedPrice: 1000 }],
    vendors: []
  });
  console.log('2. Create RFQ:', rfq.status, rfq.status === 201 ? 'OK' : rfq.data?.message || rfq.data);

  // Get POs
  const pos = await request('GET', '/api/purchase-orders', token);
  console.log('3. Get POs:', pos.data?.orders?.length, 'orders');

  if (pos.data?.orders?.length > 0) {
    const poId = pos.data.orders[0].id;
    
    // Generate Invoice
    const inv = await request('POST', '/api/invoices', token, {
      purchaseOrderId: poId,
      dueDate: '2026-08-01'
    });
    console.log('4. Generate Invoice:', inv.status, inv.status === 201 ? 'OK - ' + inv.data.invoiceNumber : inv.data?.message || inv.data);
  }

  process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
