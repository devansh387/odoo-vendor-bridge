const { sequelize, User, Vendor, RFQ, RFQItem, RFQVendor, Quotation, QuotationItem, Approval, PurchaseOrder, POItem, Invoice, InvoiceItem, ActivityLog } = require('../models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Connected. Seeding data...');

    // Clear existing data
    await InvoiceItem.destroy({ where: {} });
    await Invoice.destroy({ where: {} });
    await POItem.destroy({ where: {} });
    await PurchaseOrder.destroy({ where: {} });
    await Approval.destroy({ where: {} });
    await QuotationItem.destroy({ where: {} });
    await Quotation.destroy({ where: {} });
    await RFQVendor.destroy({ where: {} });
    await RFQItem.destroy({ where: {} });
    await RFQ.destroy({ where: {} });
    await Vendor.destroy({ where: {} });
    await ActivityLog.destroy({ where: {} });
    await User.destroy({ where: {} });

    console.log('Cleared old data.');

    // Create Users
    const admin = await User.create({ name: 'Devansh Shah', email: 'admin@vendorbridge.com', password: 'admin123', role: 'admin', phone: '+91 98765 43210' });
    const officer = await User.create({ name: 'Priya Sharma', email: 'priya@vendorbridge.com', password: 'officer123', role: 'procurement_officer', phone: '+91 87654 32109' });
    const manager = await User.create({ name: 'Rajesh Kumar', email: 'rajesh@vendorbridge.com', password: 'manager123', role: 'manager', phone: '+91 76543 21098' });
    const vendorUser1 = await User.create({ name: 'Amit Patel', email: 'amit@techsupply.in', password: 'vendor123', role: 'vendor', phone: '+91 65432 10987' });
    const vendorUser2 = await User.create({ name: 'Sneha Reddy', email: 'sneha@officemart.in', password: 'vendor123', role: 'vendor', phone: '+91 54321 09876' });
    const vendorUser3 = await User.create({ name: 'Vikram Singh', email: 'vikram@infraworks.in', password: 'vendor123', role: 'vendor', phone: '+91 43210 98765' });

    console.log('Users created.');

    // Create Vendors
    const vendor1 = await Vendor.create({
      name: 'Amit Patel', email: 'amit@techsupply.in', phone: '+91 65432 10987',
      company: 'TechSupply India Pvt Ltd', gstNumber: '27AABCT1234F1ZP',
      category: 'IT Services', status: 'active', rating: 4.5, totalOrders: 12,
      addressStreet: '42, Electronic City', addressCity: 'Bangalore', addressState: 'Karnataka', addressZipCode: '560100',
      userId: vendorUser1.id, createdBy: admin.id
    });
    const vendor2 = await Vendor.create({
      name: 'Sneha Reddy', email: 'sneha@officemart.in', phone: '+91 54321 09876',
      company: 'OfficeMart Solutions', gstNumber: '36AABCO5678G2ZQ',
      category: 'Office Supplies', status: 'active', rating: 4.2, totalOrders: 8,
      addressStreet: '15, Jubilee Hills', addressCity: 'Hyderabad', addressState: 'Telangana', addressZipCode: '500033',
      userId: vendorUser2.id, createdBy: admin.id
    });
    const vendor3 = await Vendor.create({
      name: 'Vikram Singh', email: 'vikram@infraworks.in', phone: '+91 43210 98765',
      company: 'InfraWorks Ltd', gstNumber: '07AABCI9012H3ZR',
      category: 'Hardware', status: 'active', rating: 3.8, totalOrders: 5,
      addressStreet: '88, Connaught Place', addressCity: 'New Delhi', addressState: 'Delhi', addressZipCode: '110001',
      userId: vendorUser3.id, createdBy: admin.id
    });
    const vendor4 = await Vendor.create({
      name: 'Meera Joshi', email: 'meera@cloudnet.in', phone: '+91 32109 87654',
      company: 'CloudNet Services', gstNumber: '29AABCC3456I4ZS',
      category: 'Software', status: 'active', rating: 4.7, totalOrders: 15,
      addressStreet: '7, Koramangala', addressCity: 'Bangalore', addressState: 'Karnataka', addressZipCode: '560034',
      createdBy: officer.id
    });
    const vendor5 = await Vendor.create({
      name: 'Arjun Nair', email: 'arjun@logiprime.in', phone: '+91 21098 76543',
      company: 'LogiPrime Transport', gstNumber: '32AABCL7890J5ZT',
      category: 'Logistics', status: 'pending', rating: 0, totalOrders: 0,
      addressStreet: '23, Marine Drive', addressCity: 'Kochi', addressState: 'Kerala', addressZipCode: '682001',
      createdBy: officer.id
    });

    console.log('Vendors created.');

    // Create RFQs
    const rfq1 = await RFQ.create({ rfqNumber: 'RFQ-00001', title: 'Office Laptops Procurement', description: 'Need 25 business laptops for the new team expansion. Must have i7 processor, 16GB RAM minimum.', deadline: new Date('2026-07-15'), status: 'published', quotationsCount: 2, createdBy: officer.id });
    const rfq2 = await RFQ.create({ rfqNumber: 'RFQ-00002', title: 'Annual Office Supplies', description: 'Quarterly office supplies including stationery, printer cartridges, and desk accessories.', deadline: new Date('2026-06-30'), status: 'published', quotationsCount: 2, createdBy: officer.id });
    const rfq3 = await RFQ.create({ rfqNumber: 'RFQ-00003', title: 'Server Infrastructure Upgrade', description: 'Upgrade server room with new racks, UPS systems and networking equipment.', deadline: new Date('2026-08-01'), status: 'published', quotationsCount: 1, createdBy: officer.id });
    const rfq4 = await RFQ.create({ rfqNumber: 'RFQ-00004', title: 'Cloud Hosting Services', description: 'Annual cloud hosting contract for production workloads. Need HA setup with 99.9% SLA.', deadline: new Date('2026-07-20'), status: 'draft', quotationsCount: 0, createdBy: officer.id });
    const rfq5 = await RFQ.create({ rfqNumber: 'RFQ-00005', title: 'Office Furniture - Standing Desks', description: '40 motorized standing desks for the new floor.', deadline: new Date('2026-06-25'), status: 'closed', quotationsCount: 2, createdBy: admin.id });

    // RFQ Items
    await RFQItem.bulkCreate([
      { rfqId: rfq1.id, name: 'Business Laptop i7/16GB/512SSD', quantity: 25, unit: 'pcs', estimatedPrice: 72000 },
      { rfqId: rfq1.id, name: 'Laptop Bag', quantity: 25, unit: 'pcs', estimatedPrice: 1500 },
      { rfqId: rfq1.id, name: 'Wireless Mouse', quantity: 25, unit: 'pcs', estimatedPrice: 800 },
      { rfqId: rfq2.id, name: 'A4 Paper (500 sheets)', quantity: 100, unit: 'reams', estimatedPrice: 250 },
      { rfqId: rfq2.id, name: 'Printer Cartridge - Black', quantity: 20, unit: 'pcs', estimatedPrice: 2200 },
      { rfqId: rfq2.id, name: 'Whiteboard Markers (box)', quantity: 30, unit: 'boxes', estimatedPrice: 350 },
      { rfqId: rfq3.id, name: '42U Server Rack', quantity: 4, unit: 'pcs', estimatedPrice: 45000 },
      { rfqId: rfq3.id, name: '10KVA Online UPS', quantity: 2, unit: 'pcs', estimatedPrice: 185000 },
      { rfqId: rfq3.id, name: '48-Port Managed Switch', quantity: 4, unit: 'pcs', estimatedPrice: 32000 },
      { rfqId: rfq4.id, name: 'Cloud Hosting - Production', quantity: 12, unit: 'months', estimatedPrice: 45000 },
      { rfqId: rfq4.id, name: 'Managed Database Service', quantity: 12, unit: 'months', estimatedPrice: 15000 },
      { rfqId: rfq5.id, name: 'Motorized Standing Desk', quantity: 40, unit: 'pcs', estimatedPrice: 28000 },
    ]);

    // RFQ-Vendor assignments
    await RFQVendor.bulkCreate([
      { rfqId: rfq1.id, vendorId: vendor1.id },
      { rfqId: rfq1.id, vendorId: vendor3.id },
      { rfqId: rfq2.id, vendorId: vendor2.id },
      { rfqId: rfq2.id, vendorId: vendor3.id },
      { rfqId: rfq3.id, vendorId: vendor1.id },
      { rfqId: rfq3.id, vendorId: vendor3.id },
      { rfqId: rfq4.id, vendorId: vendor4.id },
      { rfqId: rfq5.id, vendorId: vendor2.id },
      { rfqId: rfq5.id, vendorId: vendor3.id },
    ]);

    console.log('RFQs created.');

    // Quotations
    const qt1 = await Quotation.create({ quotationNumber: 'QT-00001', rfqId: rfq1.id, vendorId: vendor1.id, totalAmount: 1856250, deliveryTimeline: 14, notes: 'Dell Latitude 5540, includes 3-year warranty. Bulk discount applied.', status: 'accepted', submittedBy: vendorUser1.id });
    const qt2 = await Quotation.create({ quotationNumber: 'QT-00002', rfqId: rfq1.id, vendorId: vendor3.id, totalAmount: 1925000, deliveryTimeline: 21, notes: 'HP ProBook 450, includes on-site support for 2 years.', status: 'rejected', submittedBy: vendorUser3.id });
    const qt3 = await Quotation.create({ quotationNumber: 'QT-00003', rfqId: rfq2.id, vendorId: vendor2.id, totalAmount: 79500, deliveryTimeline: 5, notes: 'All branded items. Free delivery within city.', status: 'accepted', submittedBy: vendorUser2.id });
    const qt4 = await Quotation.create({ quotationNumber: 'QT-00004', rfqId: rfq2.id, vendorId: vendor3.id, totalAmount: 84200, deliveryTimeline: 7, notes: 'Mix of branded and generic items.', status: 'rejected', submittedBy: vendorUser3.id });
    const qt5 = await Quotation.create({ quotationNumber: 'QT-00005', rfqId: rfq3.id, vendorId: vendor1.id, totalAmount: 698000, deliveryTimeline: 30, notes: 'APC racks and Schneider UPS. Installation included.', status: 'under_review', submittedBy: vendorUser1.id });

    // Quotation Items
    await QuotationItem.bulkCreate([
      { quotationId: qt1.id, name: 'Dell Latitude 5540 i7/16GB/512SSD', quantity: 25, unitPrice: 70500, totalPrice: 1762500 },
      { quotationId: qt1.id, name: 'Dell Laptop Bag', quantity: 25, unitPrice: 1200, totalPrice: 30000 },
      { quotationId: qt1.id, name: 'Logitech M720 Mouse', quantity: 25, unitPrice: 2550, totalPrice: 63750 },
      { quotationId: qt2.id, name: 'HP ProBook 450 G10 i7/16GB/512SSD', quantity: 25, unitPrice: 73000, totalPrice: 1825000 },
      { quotationId: qt2.id, name: 'HP Laptop Bag', quantity: 25, unitPrice: 1400, totalPrice: 35000 },
      { quotationId: qt2.id, name: 'HP Wireless Mouse', quantity: 25, unitPrice: 2600, totalPrice: 65000 },
      { quotationId: qt3.id, name: 'A4 Paper (500 sheets)', quantity: 100, unitPrice: 220, totalPrice: 22000 },
      { quotationId: qt3.id, name: 'HP 26A Cartridge', quantity: 20, unitPrice: 2100, totalPrice: 42000 },
      { quotationId: qt3.id, name: 'Staedtler Markers (box/10)', quantity: 30, unitPrice: 517, totalPrice: 15500 },
      { quotationId: qt4.id, name: 'A4 Paper', quantity: 100, unitPrice: 240, totalPrice: 24000 },
      { quotationId: qt4.id, name: 'Canon Cartridge', quantity: 20, unitPrice: 2310, totalPrice: 46200 },
      { quotationId: qt4.id, name: 'Generic Markers (box)', quantity: 30, unitPrice: 467, totalPrice: 14000 },
      { quotationId: qt5.id, name: 'APC 42U NetShelter', quantity: 4, unitPrice: 42000, totalPrice: 168000 },
      { quotationId: qt5.id, name: 'Schneider 10KVA Online UPS', quantity: 2, unitPrice: 178000, totalPrice: 356000 },
      { quotationId: qt5.id, name: 'Cisco SG350-48 Switch', quantity: 4, unitPrice: 43500, totalPrice: 174000 },
    ]);

    console.log('Quotations created.');

    // Approvals
    const app1 = await Approval.create({ quotationId: qt1.id, rfqId: rfq1.id, requestedBy: officer.id, approver: manager.id, status: 'approved', remarks: 'Good pricing. Dell has been reliable. Approved.', approvedAt: new Date('2026-05-20') });
    const app2 = await Approval.create({ quotationId: qt3.id, rfqId: rfq2.id, requestedBy: officer.id, approver: manager.id, status: 'approved', remarks: 'Within budget. Proceed.', approvedAt: new Date('2026-05-22') });
    const app3 = await Approval.create({ quotationId: qt5.id, rfqId: rfq3.id, requestedBy: officer.id, approver: manager.id, status: 'pending' });

    console.log('Approvals created.');

    // Purchase Orders
    const po1 = await PurchaseOrder.create({
      poNumber: 'PO-00001', rfqId: rfq1.id, quotationId: qt1.id, vendorId: vendor1.id, approvalId: app1.id,
      subtotal: 1856250, taxRate: 18, taxAmount: 334125, totalAmount: 2190375,
      status: 'completed', deliveryDate: new Date('2026-06-03'), terms: 'Net 30. Delivery to Bangalore office.',
      createdBy: officer.id
    });
    const po2 = await PurchaseOrder.create({
      poNumber: 'PO-00002', rfqId: rfq2.id, quotationId: qt3.id, vendorId: vendor2.id, approvalId: app2.id,
      subtotal: 79500, taxRate: 18, taxAmount: 14310, totalAmount: 93810,
      status: 'acknowledged', deliveryDate: new Date('2026-05-30'), terms: 'COD on delivery.',
      createdBy: officer.id
    });
    const po3 = await PurchaseOrder.create({
      poNumber: 'PO-00003', rfqId: rfq5.id, quotationId: qt3.id, vendorId: vendor2.id, approvalId: app2.id,
      subtotal: 1120000, taxRate: 18, taxAmount: 201600, totalAmount: 1321600,
      status: 'sent', deliveryDate: new Date('2026-07-10'), terms: 'Installation included. Net 45.',
      createdBy: admin.id
    });

    // PO Items
    await POItem.bulkCreate([
      { purchaseOrderId: po1.id, name: 'Dell Latitude 5540 i7/16GB/512SSD', quantity: 25, unitPrice: 70500, totalPrice: 1762500 },
      { purchaseOrderId: po1.id, name: 'Dell Laptop Bag', quantity: 25, unitPrice: 1200, totalPrice: 30000 },
      { purchaseOrderId: po1.id, name: 'Logitech M720 Mouse', quantity: 25, unitPrice: 2550, totalPrice: 63750 },
      { purchaseOrderId: po2.id, name: 'A4 Paper (500 sheets)', quantity: 100, unitPrice: 220, totalPrice: 22000 },
      { purchaseOrderId: po2.id, name: 'HP 26A Cartridge', quantity: 20, unitPrice: 2100, totalPrice: 42000 },
      { purchaseOrderId: po2.id, name: 'Staedtler Markers (box/10)', quantity: 30, unitPrice: 517, totalPrice: 15500 },
      { purchaseOrderId: po3.id, name: 'Motorized Standing Desk', quantity: 40, unitPrice: 28000, totalPrice: 1120000 },
    ]);

    console.log('Purchase Orders created.');

    // Invoices
    const inv1 = await Invoice.create({
      invoiceNumber: 'INV-00001', purchaseOrderId: po1.id, vendorId: vendor1.id,
      subtotal: 1856250, taxRate: 18, taxAmount: 334125, totalAmount: 2190375,
      status: 'paid', dueDate: new Date('2026-07-03'), paidAt: new Date('2026-06-28'),
      createdBy: officer.id
    });
    const inv2 = await Invoice.create({
      invoiceNumber: 'INV-00002', purchaseOrderId: po2.id, vendorId: vendor2.id,
      subtotal: 79500, taxRate: 18, taxAmount: 14310, totalAmount: 93810,
      status: 'sent', dueDate: new Date('2026-06-30'), emailSentAt: new Date('2026-06-01'),
      createdBy: officer.id
    });
    const inv3 = await Invoice.create({
      invoiceNumber: 'INV-00003', purchaseOrderId: po3.id, vendorId: vendor2.id,
      subtotal: 1120000, taxRate: 18, taxAmount: 201600, totalAmount: 1321600,
      status: 'generated', dueDate: new Date('2026-08-20'),
      createdBy: admin.id
    });

    // Invoice Items
    await InvoiceItem.bulkCreate([
      { invoiceId: inv1.id, name: 'Dell Latitude 5540 i7/16GB/512SSD', quantity: 25, unitPrice: 70500, totalPrice: 1762500 },
      { invoiceId: inv1.id, name: 'Dell Laptop Bag', quantity: 25, unitPrice: 1200, totalPrice: 30000 },
      { invoiceId: inv1.id, name: 'Logitech M720 Mouse', quantity: 25, unitPrice: 2550, totalPrice: 63750 },
      { invoiceId: inv2.id, name: 'A4 Paper (500 sheets)', quantity: 100, unitPrice: 220, totalPrice: 22000 },
      { invoiceId: inv2.id, name: 'HP 26A Cartridge', quantity: 20, unitPrice: 2100, totalPrice: 42000 },
      { invoiceId: inv2.id, name: 'Staedtler Markers (box/10)', quantity: 30, unitPrice: 517, totalPrice: 15500 },
      { invoiceId: inv3.id, name: 'Motorized Standing Desk', quantity: 40, unitPrice: 28000, totalPrice: 1120000 },
    ]);

    console.log('Invoices created.');

    // Activity Logs
    await ActivityLog.bulkCreate([
      { userId: admin.id, action: 'signup', module: 'auth', description: 'Admin account created' },
      { userId: officer.id, action: 'signup', module: 'auth', description: 'Priya Sharma registered as Procurement Officer' },
      { userId: officer.id, action: 'create', module: 'vendor', description: 'Vendor created: TechSupply India Pvt Ltd' },
      { userId: officer.id, action: 'create', module: 'vendor', description: 'Vendor created: OfficeMart Solutions' },
      { userId: officer.id, action: 'create', module: 'vendor', description: 'Vendor created: InfraWorks Ltd' },
      { userId: officer.id, action: 'create', module: 'rfq', description: 'RFQ created: Office Laptops Procurement' },
      { userId: officer.id, action: 'publish', module: 'rfq', description: 'RFQ published: RFQ-00001' },
      { userId: officer.id, action: 'create', module: 'rfq', description: 'RFQ created: Annual Office Supplies' },
      { userId: officer.id, action: 'publish', module: 'rfq', description: 'RFQ published: RFQ-00002' },
      { userId: vendorUser1.id, action: 'create', module: 'quotation', description: 'Quotation submitted: QT-00001 for RFQ-00001' },
      { userId: vendorUser3.id, action: 'create', module: 'quotation', description: 'Quotation submitted: QT-00002 for RFQ-00001' },
      { userId: vendorUser2.id, action: 'create', module: 'quotation', description: 'Quotation submitted: QT-00003 for RFQ-00002' },
      { userId: officer.id, action: 'create', module: 'approval', description: 'Approval requested for QT-00001 (Laptops)' },
      { userId: manager.id, action: 'approve', module: 'approval', description: 'Quotation QT-00001 approved by Rajesh Kumar' },
      { userId: officer.id, action: 'create', module: 'purchase_order', description: 'PO generated: PO-00001 - ₹21,90,375' },
      { userId: officer.id, action: 'create', module: 'purchase_order', description: 'PO generated: PO-00002 - ₹93,810' },
      { userId: officer.id, action: 'create', module: 'invoice', description: 'Invoice generated: INV-00001' },
      { userId: officer.id, action: 'email', module: 'invoice', description: 'Invoice INV-00002 sent via email to sneha@officemart.in' },
      { userId: admin.id, action: 'create', module: 'purchase_order', description: 'PO generated: PO-00003 - Standing Desks' },
      { userId: admin.id, action: 'create', module: 'invoice', description: 'Invoice generated: INV-00003' },
    ]);

    console.log('Activity logs created.');
    console.log('\n✓ Seed complete! Login credentials:');
    console.log('  Admin:     admin@vendorbridge.com / admin123');
    console.log('  Officer:   priya@vendorbridge.com / officer123');
    console.log('  Manager:   rajesh@vendorbridge.com / manager123');
    console.log('  Vendor:    amit@techsupply.in / vendor123');
    console.log('  Vendor:    sneha@officemart.in / vendor123');
    console.log('  Vendor:    vikram@infraworks.in / vendor123');

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
