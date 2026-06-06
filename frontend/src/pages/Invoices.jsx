import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchInvoices(); }, []);

  const fetchInvoices = async () => {
    try {
      const { data } = await api.get('/invoices');
      setInvoices(data.invoices);
    } catch {
      toast.error('Failed to fetch invoices');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = { generated: 'badge-info', sent: 'badge-warning', paid: 'badge-success', overdue: 'badge-danger', cancelled: 'badge-neutral' };
    return <span className={styles[status] || 'badge-neutral'}>{status}</span>;
  };

  return (
    <div className="space-y-5 max-w-5xl">
      <p className="text-sm text-stone-500">View and manage invoices</p>

      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        {loading ? (
          <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
        ) : invoices.length === 0 ? (
          <p className="text-center py-10 text-sm text-stone-400">No invoices yet. Generate from Purchase Orders.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/70">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Invoice #</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Vendor</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Date</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide"></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-4 py-3 font-mono font-medium text-stone-800">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 text-stone-600">{inv.vendor?.company || inv.vendor?.name}</td>
                  <td className="px-4 py-3 text-right font-medium text-stone-800">₹{inv.totalAmount?.toLocaleString()}</td>
                  <td className="px-4 py-3">{getStatusBadge(inv.status)}</td>
                  <td className="px-4 py-3 text-stone-400">{format(new Date(inv.createdAt), 'dd MMM yyyy')}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/dashboard/invoices/${inv.id}`} className="text-amber-600 hover:text-amber-700 text-xs font-medium">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Invoices;
