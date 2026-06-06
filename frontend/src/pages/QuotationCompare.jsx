import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const QuotationCompare = () => {
  const { rfqId } = useParams();
  const [data, setData] = useState({ rfq: null, quotations: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, [rfqId]);

  const fetchData = async () => {
    try {
      const res = await api.get(`/quotations/compare/${rfqId}`);
      setData(res.data);
    } catch {
      toast.error('Failed to load comparison');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestApproval = async (quotationId) => {
    const approver = prompt('Enter approver user ID (manager):');
    if (!approver) return;
    try {
      await api.post('/approvals', {
        quotation: quotationId,
        rfq: rfqId,
        approver
      });
      toast.success('Approval requested');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request approval');
    }
  };

  if (loading) return <p className="text-center py-10 text-sm text-stone-400">Loading...</p>;

  const lowestPrice = data.quotations.length > 0
    ? Math.min(...data.quotations.map(q => q.totalAmount))
    : 0;

  return (
    <div className="space-y-5 max-w-5xl">
      <div>
        <h1 className="text-lg font-semibold text-stone-900">Compare Quotations</h1>
        <p className="text-sm text-stone-500">{data.rfq?.title} ({data.rfq?.rfqNumber})</p>
      </div>

      {data.quotations.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-stone-400 text-sm">No quotations received yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.quotations.map((q) => (
            <div
              key={q.id}
              className={`card relative ${q.totalAmount === lowestPrice ? 'border-green-300 bg-green-50/30' : ''}`}
            >
              {q.totalAmount === lowestPrice && (
                <span className="absolute top-3 right-3 text-[10px] font-semibold bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                  LOWEST
                </span>
              )}

              <div className="mb-3">
                <p className="font-medium text-stone-800">{q.vendor?.name}</p>
                <p className="text-xs text-stone-400">{q.vendor?.company}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Amount</span>
                  <span className="font-semibold text-stone-900">₹{q.totalAmount?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Delivery</span>
                  <span className="text-stone-700">{q.deliveryTimeline} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Rating</span>
                  <span className="text-amber-600">{q.vendor?.rating || 0} ★</span>
                </div>
              </div>

              {q.notes && (
                <p className="mt-3 text-xs text-stone-400 italic border-t border-stone-100 pt-2">"{q.notes}"</p>
              )}

              <button
                onClick={() => handleRequestApproval(q.id)}
                className="btn-primary w-full text-sm mt-4"
              >
                Request Approval
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuotationCompare;
