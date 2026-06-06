import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const PurchaseOrderDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrder(); }, [id]);

  const fetchOrder = async () => {
    try {
      const { data } = await api.get(`/purchase-orders/${id}`);
      setOrder(data);
    } catch {
      toast.error('Failed to load PO');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInvoice = async () => {
    try {
      const { data } = await api.post('/invoices', {
        purchaseOrderId: id,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      });
      toast.success('Invoice generated');
      navigate(`/dashboard/invoices/${data.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate invoice');
    }
  };

  if (loading) return <p className="text-center py-10 text-sm text-stone-400">Loading...</p>;
  if (!order) return <p className="text-center py-10 text-sm text-stone-400">PO not found</p>;

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-mono text-stone-400">{order.poNumber}</p>
          <h1 className="text-lg font-semibold text-stone-900">Purchase Order</h1>
        </div>
        {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
          <button onClick={handleGenerateInvoice} className="btn-primary text-sm">Generate Invoice</button>
        )}
      </div>

      <div className="card text-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          <div><p className="text-xs text-stone-400">Status</p><p className="font-medium capitalize">{order.status}</p></div>
          <div><p className="text-xs text-stone-400">Date</p><p className="font-medium">{format(new Date(order.createdAt), 'dd MMM yyyy')}</p></div>
          <div><p className="text-xs text-stone-400">Delivery</p><p className="font-medium">{order.deliveryDate ? format(new Date(order.deliveryDate), 'dd MMM yyyy') : 'TBD'}</p></div>
          <div><p className="text-xs text-stone-400">Created by</p><p className="font-medium">{order.creator?.name}</p></div>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="text-xs text-stone-400 mb-1">Vendor</p>
          <p className="font-medium text-stone-800">{order.vendor?.name} — {order.vendor?.company}</p>
          <p className="text-stone-500 text-xs">{order.vendor?.email} · {order.vendor?.phone}</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-sm font-medium text-stone-700 mb-3">Items</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-100">
              <th className="text-left py-2 text-xs text-stone-500">Item</th>
              <th className="text-left py-2 text-xs text-stone-500">Qty</th>
              <th className="text-right py-2 text-xs text-stone-500">Unit Price</th>
              <th className="text-right py-2 text-xs text-stone-500">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((item, i) => (
              <tr key={i} className="border-b border-stone-50">
                <td className="py-2 text-stone-800">{item.name}</td>
                <td className="py-2 text-stone-600">{item.quantity}</td>
                <td className="py-2 text-stone-600 text-right">₹{item.unitPrice?.toLocaleString()}</td>
                <td className="py-2 font-medium text-stone-800 text-right">₹{item.totalPrice?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 pt-3 border-t border-stone-100 space-y-1 text-sm text-right">
          <p><span className="text-stone-400">Subtotal:</span> <span className="text-stone-700">₹{order.subtotal?.toLocaleString()}</span></p>
          <p><span className="text-stone-400">GST ({order.taxRate}%):</span> <span className="text-stone-700">₹{order.taxAmount?.toLocaleString()}</span></p>
          <p className="text-base font-bold pt-1 border-t border-stone-100"><span className="text-stone-600">Total:</span> ₹{order.totalAmount?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderDetail;
