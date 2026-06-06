import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const InvoiceDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => { fetchInvoice(); }, [id]);

  const fetchInvoice = async () => {
    try {
      const { data } = await api.get(`/invoices/${id}`);
      setInvoice(data);
    } catch {
      toast.error('Failed to load invoice');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const response = await api.get(`/invoices/${id}/pdf`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${invoice.invoiceNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success('PDF downloaded');
    } catch {
      toast.error('Failed to download PDF');
    }
  };

  const handlePrint = () => { window.print(); };

  const handleSendEmail = async () => {
    setSending(true);
    try {
      await api.post(`/invoices/${id}/email`);
      toast.success('Invoice sent via email');
      fetchInvoice();
    } catch {
      toast.error('Failed to send. Check email config.');
    } finally {
      setSending(false);
    }
  };

  if (loading) return <p className="text-center py-10 text-sm text-stone-400">Loading...</p>;
  if (!invoice) return <p className="text-center py-10 text-sm text-stone-400">Invoice not found</p>;

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-start justify-between no-print">
        <div>
          <p className="text-xs font-mono text-stone-400">{invoice.invoiceNumber}</p>
          <h1 className="text-lg font-semibold text-stone-900">Invoice</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={handleDownloadPDF} className="btn-outline text-xs">Download PDF</button>
          <button onClick={handlePrint} className="btn-outline text-xs">Print</button>
          {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
            <button onClick={handleSendEmail} disabled={sending} className="btn-primary text-xs">
              {sending ? 'Sending...' : 'Email'}
            </button>
          )}
        </div>
      </div>

      {/* Invoice document */}
      <div className="card border-stone-200" id="invoice-print">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">VB</span>
            </div>
            <span className="text-sm font-semibold text-stone-800">VendorBridge</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-stone-800">INVOICE</p>
            <p className="text-xs text-stone-400">{invoice.invoiceNumber}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6 text-sm">
          <div>
            <p className="text-xs text-stone-400 uppercase font-medium mb-1">Bill To</p>
            <p className="font-medium text-stone-800">{invoice.vendor?.name}</p>
            <p className="text-stone-500">{invoice.vendor?.company}</p>
            <p className="text-stone-400">{invoice.vendor?.email}</p>
            <p className="text-stone-400">{invoice.vendor?.phone}</p>
          </div>
          <div className="text-right space-y-0.5">
            <p className="text-xs text-stone-400">Date: <span className="text-stone-700">{format(new Date(invoice.createdAt), 'dd MMM yyyy')}</span></p>
            <p className="text-xs text-stone-400">Due: <span className="text-stone-700">{invoice.dueDate ? format(new Date(invoice.dueDate), 'dd MMM yyyy') : '—'}</span></p>
            <p className="text-xs text-stone-400">PO: <span className="text-stone-700">{invoice.purchaseOrder?.poNumber}</span></p>
            <p className="text-xs text-stone-400">Status: <span className="text-stone-700 capitalize">{invoice.status}</span></p>
          </div>
        </div>

        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="bg-stone-800 text-white">
              <th className="text-left px-3 py-2 text-xs font-medium">Item</th>
              <th className="text-center px-3 py-2 text-xs font-medium">Qty</th>
              <th className="text-right px-3 py-2 text-xs font-medium">Price</th>
              <th className="text-right px-3 py-2 text-xs font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items?.map((item, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-stone-50' : ''}>
                <td className="px-3 py-2 text-stone-800">{item.name}</td>
                <td className="px-3 py-2 text-center text-stone-600">{item.quantity}</td>
                <td className="px-3 py-2 text-right text-stone-600">₹{item.unitPrice?.toLocaleString()}</td>
                <td className="px-3 py-2 text-right font-medium text-stone-800">₹{item.totalPrice?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-48 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-stone-400">Subtotal</span><span>₹{invoice.subtotal?.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-stone-400">GST ({invoice.taxRate}%)</span><span>₹{invoice.taxAmount?.toLocaleString()}</span></div>
            <div className="flex justify-between font-bold text-base pt-1 border-t border-stone-200">
              <span>Total</span><span className="text-amber-600">₹{invoice.totalAmount?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-stone-300">Generated by VendorBridge ERP</p>
      </div>
    </div>
  );
};

export default InvoiceDetail;
