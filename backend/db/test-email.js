const http = require('http');

function request(method, path, token, body) {
  return new Promise((resolve) => {
    const data = body ? JSON.stringify(body) : '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = 'Bearer ' + token;
    if (body) headers['Content-Length'] = Buffer.byteLength(data);
    const req = http.request({ hostname: 'localhost', port: 5000, path, method, headers }, res => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => { try { resolve({ status: res.statusCode, data: JSON.parse(b) }); } catch { resolve({ status: res.statusCode, data: b }); } });
    });
    if (body) req.write(data);
    req.end();
  });
}

async function main() {
  const login = await request('POST', '/api/auth/login', null, { email: 'admin@vendorbridge.com', password: 'admin123' });
  const token = login.data.token;

  // Get invoices
  const invs = await request('GET', '/api/invoices', token);
  if (invs.data?.invoices?.length > 0) {
    const invId = invs.data.invoices[0].id;
    console.log('Sending email for invoice:', invs.data.invoices[0].invoiceNumber);
    const email = await request('POST', `/api/invoices/${invId}/email`, token);
    console.log('Email result:', email.status, email.data);
  } else {
    console.log('No invoices found');
  }
  process.exit(0);
}
main();
