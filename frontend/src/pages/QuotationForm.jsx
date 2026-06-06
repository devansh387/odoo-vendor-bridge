import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const QuotationForm = () => {
  const { rfqId } = useParams();
  const navigate = useNavigate();
  const [rfq, setRfq] = useState(null);
  const [items, setItems] = useState([]);
  const [deliveryTimeline, setDeliveryTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRFQ();
  }, [rfqId]);

  const fetchRFQ = async () => {
    try {
      const { data } = await api.get(`/rfqs/${rfqId}`);
      setRfq(data);
      setItems(data.items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        unitPrice: '',
        totalPrice: 0,
        deliveryDays: ''
      })));
    } catch {
      toast.error('Failed to load RFQ');
      navigate('/dashboard/rfqs');
    }
  };

  const updateItem = (index, field, value) => {
    // Block negative
    if (Number(value) < 0) return;
    const updated = [...items];
    updated[index][field] = value;
    if (field === 'unitPrice') {
      updated[index].totalPrice = Math.max(0, Number(value) * updated[index].quantity);
    }
    setItems(updated);
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.some(i => !i.unitPrice || Number(i.unitPrice) <= 0)) {
      toast.error('Please enter valid prices for all items');
      return;
    }
    if (!deliveryTimeline || Number(deliveryTimeline) < 1) {
      toast.error('Please enter a valid delivery timeline');
      return;
    }
    setLoading(true);
    try {
      await api.post('/quotations', {
        rfq: rfqId,
        items,
        totalAmount,
        deliveryTimeline: Number(deliveryTimeline),
        notes
      });
      toast.success('Quotation submitted');
      navigate('/dashboard/quotations');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit quotation');
    } finally {
      setLoading(false);
    }
  };

  if (!rfq) return <div className="flex items-center justify-center h-64"><p className="text-stone-400 text-sm">Loading...</p></div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-lg font-semibold text-stone-900 mb-1">Submit Quotation</h1>
      <p className="text-sm text-stone-500 mb-5">For: {rfq.title} ({rfq.rfqNumber})</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-3">
          <label className="text-sm font-medium text-stone-700">Pricing</label>
          {items.map((item, index) => (
            <div key={index} className="flex gap-3 items-end p-3 bg-stone-50 rounded border border-stone-100">
              <div className="flex-1">
                <p className="text-sm font-medium text-stone-800">{item.name}</p>
                <p className="text-xs text-stone-400">Qty: {item.quantity}</p>
              </div>
              <div className="w-28">
                <label className="block text-xs text-stone-500 mb-0.5">Unit Price (₹)</label>
                <input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(index, 'unitPrice', e.target.value)}
                  className="input-field text-sm"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="w-24 text-right">
                <label className="block text-xs text-stone-500 mb-0.5">Total</label>
                <p className="text-sm font-medium text-stone-800">₹{item.totalPrice.toLocaleString()}</p>
              </div>
              <div className="w-16">
                <label className="block text-xs text-stone-500 mb-0.5">Days</label>
                <input
                  type="number"
                  value={item.deliveryDays}
                  onChange={(e) => updateItem(index, 'deliveryDays', e.target.value)}
                  className="input-field text-sm"
                  min="1"
                  placeholder="—"
                />
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-2 border-t border-stone-100">
            <div className="text-right">
              <p className="text-xs text-stone-500">Grand Total</p>
              <p className="text-xl font-bold text-stone-900">₹{totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card space-y-3">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Delivery Timeline (days) *</label>
            <input
              type="number"
              value={deliveryTimeline}
              onChange={(e) => { if (Number(e.target.value) >= 0) setDeliveryTimeline(e.target.value); }}
              className="input-field max-w-xs"
              min="1"
              placeholder="e.g. 14"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="input-field" rows={2} placeholder="Terms, conditions, or additional info..." />
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Submitting...' : 'Submit Quotation'}
          </button>
          <button type="button" onClick={() => navigate('/dashboard/rfqs')} className="btn-outline">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default QuotationForm;
