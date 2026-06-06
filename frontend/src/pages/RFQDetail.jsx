import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const RFQDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [rfq, setRfq] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchRFQ(); }, [id]);

  const fetchRFQ = async () => {
    try {
      const { data } = await api.get(`/rfqs/${id}`);
      setRfq(data);
    } catch {
      toast.error('Failed to load RFQ');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    try {
      await api.put(`/rfqs/${id}/publish`);
      toast.success('RFQ published');
      fetchRFQ();
    } catch {
      toast.error('Failed to publish');
    }
  };

  if (loading) return <p className="text-center py-10 text-sm text-stone-400">Loading...</p>;
  if (!rfq) return <p className="text-center py-10 text-sm text-stone-400">RFQ not found</p>;

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-mono text-stone-400 mb-0.5">{rfq.rfqNumber}</p>
          <h1 className="text-lg font-semibold text-stone-900">{rfq.title}</h1>
        </div>
        <div className="flex gap-2">
          {rfq.status === 'draft' && (user?.role === 'admin' || user?.role === 'procurement_officer') && (
            <button onClick={handlePublish} className="btn-primary text-sm">Publish</button>
          )}
          {rfq.status === 'published' && user?.role === 'vendor' && (
            <Link to={`/dashboard/quotations/new/${rfq.id}`} className="btn-primary text-sm">Submit Quotation</Link>
          )}
          {rfq.status === 'published' && (user?.role === 'admin' || user?.role === 'procurement_officer') && (
            <Link to={`/dashboard/quotations/compare/${rfq.id}`} className="btn-outline text-sm">Compare Quotes</Link>
          )}
        </div>
      </div>

      <div className="card">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-xs text-stone-400">Status</p>
            <p className="font-medium text-stone-800 capitalize">{rfq.status}</p>
          </div>
          <div>
            <p className="text-xs text-stone-400">Deadline</p>
            <p className="font-medium text-stone-800">{format(new Date(rfq.deadline), 'dd MMM yyyy')}</p>
          </div>
          <div>
            <p className="text-xs text-stone-400">Vendors</p>
            <p className="font-medium text-stone-800">{rfq.vendors?.length || 0}</p>
          </div>
          <div>
            <p className="text-xs text-stone-400">Quotations</p>
            <p className="font-medium text-stone-800">{rfq.quotationsCount || 0}</p>
          </div>
        </div>
        {rfq.description && (
          <p className="mt-4 pt-4 border-t border-stone-100 text-sm text-stone-600">{rfq.description}</p>
        )}
      </div>

      {/* Items */}
      <div className="card">
        <h3 className="text-sm font-medium text-stone-700 mb-3">Items</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-100">
              <th className="text-left py-2 text-xs text-stone-500 font-medium">Item</th>
              <th className="text-left py-2 text-xs text-stone-500 font-medium">Qty</th>
              <th className="text-left py-2 text-xs text-stone-500 font-medium">Unit</th>
              <th className="text-right py-2 text-xs text-stone-500 font-medium">Est. Price</th>
            </tr>
          </thead>
          <tbody>
            {rfq.items?.map((item, i) => (
              <tr key={i} className="border-b border-stone-50">
                <td className="py-2 text-stone-800">{item.name}</td>
                <td className="py-2 text-stone-600">{item.quantity}</td>
                <td className="py-2 text-stone-600">{item.unit}</td>
                <td className="py-2 text-stone-600 text-right">{item.estimatedPrice ? `₹${item.estimatedPrice}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vendors */}
      {rfq.vendors?.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-medium text-stone-700 mb-2">Assigned Vendors</h3>
          <div className="space-y-1.5">
            {rfq.vendors.map((vendor) => (
              <div key={vendor.id} className="flex items-center gap-2 py-1.5 text-sm">
                <div className="w-6 h-6 bg-stone-100 rounded-full flex items-center justify-center text-xs text-stone-600 font-medium">
                  {vendor.name?.charAt(0)}
                </div>
                <span className="text-stone-700">{vendor.name}</span>
                <span className="text-stone-400 text-xs">— {vendor.company}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RFQDetail;
