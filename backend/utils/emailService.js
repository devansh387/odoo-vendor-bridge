const nodemailer = require('nodemailer');

const createTransporter = () => {
  // Check if email is configured
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@gmail.com') {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const sendInvoiceEmail = async (to, subject, invoiceData, pdfBuffer) => {
  const transporter = createTransporter();

  if (!transporter) {
    // Email not configured - log and simulate success for demo
    console.log(`[EMAIL DEMO] Would send to: ${to}`);
    console.log(`[EMAIL DEMO] Subject: ${subject}`);
    console.log(`[EMAIL DEMO] Invoice: ${invoiceData.invoiceNumber} - ₹${invoiceData.totalAmount}`);
    return { messageId: 'demo-' + Date.now(), demo: true };
  }

  const mailOptions = {
    from: `"VendorBridge" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #F59E0B; padding: 20px; text-align: center;">
          <h1 style="color: #fff; margin: 0;">VendorBridge</h1>
        </div>
        <div style="padding: 30px; background: #f9f9f9;">
          <h2>Invoice ${invoiceData.invoiceNumber}</h2>
          <p>Dear ${invoiceData.vendorName},</p>
          <p>Please find attached the invoice for your reference.</p>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background: #F59E0B; color: white;">
              <td style="padding: 10px;">Invoice No.</td>
              <td style="padding: 10px;">Amount</td>
              <td style="padding: 10px;">Due Date</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${invoiceData.invoiceNumber}</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${invoiceData.totalAmount}</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${invoiceData.dueDate || 'N/A'}</td>
            </tr>
          </table>
          <p>Thank you for your business.</p>
        </div>
      </div>
    `,
    attachments: pdfBuffer ? [{
      filename: `${invoiceData.invoiceNumber}.pdf`,
      content: pdfBuffer,
      contentType: 'application/pdf'
    }] : []
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendInvoiceEmail };
