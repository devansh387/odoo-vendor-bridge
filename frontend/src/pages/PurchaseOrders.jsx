import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const PurchaseOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/purchase-orders');
      setOrders(data.orders);
    } catch {
      toast.error('Failed to fetch purchase orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = { generated: 'badge-info', sent: 'badge-warning', acknowledged: 'badge-neutral', completed: 'badge-success', cancelled: 'badge-danger' };
    return <span className={styles[status] || 'badge-neutral'}>{status}</span>;
  };

  return (
    <div className="space-y-5 max-w-5xl">
      <p className="text-sm text-stone-500">Track and manage purchase orders</p>

      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        {loading ? (
          <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="text-center py-10 text-sm text-stone-400">No purchase orders. Approve quotations to generate POs.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/70">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">PO #</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Vendor</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Date</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-4 py-3 font-mono font-medium text-stone-800">{order.poNumber}</td>
                  <td className="px-4 py-3 text-stone-600">{order.vendor?.company || order.vendor?.name}</td>
                  <td className="px-4 py-3 text-right font-medium text-stone-800">₹{order.totalAmount?.toLocaleString()}</td>
                  <td className="px-4 py-3">{getStatusBadge(order.status)}</td>
                  <td className="px-4 py-3 text-stone-400">{format(new Date(order.createdAt), 'dd MMM')}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/dashboard/purchase-orders/${order.id}`} className="text-amber-600 hover:text-amber-700 text-xs font-medium">View</Link>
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

export default PurchaseOrders;
