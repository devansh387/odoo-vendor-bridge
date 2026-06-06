import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Quotations = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchQuotations(); }, []);

  const fetchQuotations = async () => {
    try {
      const { data } = await api.get('/quotations');
      setQuotations(data.quotations);
    } catch {
      toast.error('Failed to fetch quotations');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = { submitted: 'badge-info', under_review: 'badge-warning', accepted: 'badge-success', rejected: 'badge-danger' };
    return <span className={styles[status] || 'badge-neutral'}>{status?.replace('_', ' ')}</span>;
  };

  return (
    <div className="space-y-5 max-w-5xl">
      <p className="text-sm text-stone-500">All vendor quotations</p>

      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        {loading ? (
          <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
        ) : quotations.length === 0 ? (
          <p className="text-center py-10 text-sm text-stone-400">No quotations yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/70">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Quote #</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">RFQ</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Vendor</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Delivery</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Date</th>
              </tr>
            </thead>
            <tbody>
              {quotations.map((q) => (
                <tr key={q.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-4 py-3 font-mono text-stone-700">{q.quotationNumber}</td>
                  <td className="px-4 py-3 text-stone-600">{q.rfq?.rfqNumber}</td>
                  <td className="px-4 py-3 text-stone-600">{q.vendor?.name}</td>
                  <td className="px-4 py-3 text-right font-medium text-stone-800">₹{q.totalAmount?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-stone-600">{q.deliveryTimeline} days</td>
                  <td className="px-4 py-3">{getStatusBadge(q.status)}</td>
                  <td className="px-4 py-3 text-stone-400">{format(new Date(q.createdAt), 'dd MMM yyyy')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Quotations;
