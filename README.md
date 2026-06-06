# VendorBridge - Procurement & Vendor Management ERP

A minimalistic, full-stack procurement management platform built with React, Node.js, Express, and PostgreSQL.

## Features

- **Vendor Management** - Register, categorize, and track vendors
- **RFQ Creation** - Create and publish Requests for Quotation
- **Quotation Submission** - Vendors submit pricing and timelines
- **Quotation Comparison** - Side-by-side comparison with lowest price highlighting
- **Approval Workflow** - Manager-based approve/reject system
- **Purchase Orders** - Auto-generated POs from approved quotations
- **Invoice Generation** - Create, download PDF, print, and email invoices
- **Activity Logs** - Complete audit trail of all procurement activities
- **Dashboard** - Analytics, trends, and quick actions
- **Role-Based Access** - Admin, Procurement Officer, Vendor, Manager

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, React Router
- **Backend**: Node.js, Express, PostgreSQL, Sequelize ORM
- **PDF**: PDFKit
- **Email**: Nodemailer

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+ (local or cloud)

### Setup

1. **Clone and install dependencies:**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Create sqllite database:**
   ```sql
   CREATE DATABASE vendorbridge;
   ```

3. **Configure environment:**
   ```bas
   cd backend
   cp .env.example .env
   # Edit .env with your PostgreSQL credentials and email settings
   ```

4. **Run database migration (auto-creates tables):**
   ```bash
   cd backend
   npm run db:migrate
   ```

5. **Start backend:**
   ```bash
   cd backend
   npm run dev
   ```

6. **Start frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

7. Open http://localhost:3000

## Workflow

1. Procurement Officer creates an RFQ
2. Vendors receive and submit quotations
3. Procurement team compares quotations
4. Approval workflow is initiated
5. Approved quotations generate Purchase Orders
6. Invoices are generated from Purchase Orders
7. Invoices can be printed or emailed

## User Roles

| Role | Permissions |
|------|-------------|
| Admin | Full access - manage users, vendors, analytics |
| Procurement Officer | Create RFQs, compare quotations, generate POs and invoices |
| Vendor | Submit quotations, track RFQ status, view POs |
| Manager/Approver | Approve or reject procurement requests |

## Color Theme

- Primary: Amber/Orange (#F59E0B)
- Dark: Slate/Gray (#1F2937)
- Clean, minimalistic UI with professional contrast
