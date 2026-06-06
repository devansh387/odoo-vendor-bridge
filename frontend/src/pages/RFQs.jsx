import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineEye, HiOutlinePencil } from 'react-icons/hi2';
import { format } from 'date-fns';

const RFQs = () => {
  const { user } = useAuth();
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchRFQs();
  }, [statusFilter]);

  const fetchRFQs = async () => {
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get('/rfqs', { params });
      setRfqs(data.rfqs);
    } catch {
      toast.error('Failed to fetch RFQs');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = { draft: 'badge-neutral', published: 'badge-info', closed: 'badge-success', cancelled: 'badge-danger' };
    return <span className={styles[status] || 'badge-neutral'}>{status}</span>;
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">Manage procurement requests</p>
        {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
          <Link to="/dashboard/rfqs/new" className="btn-primary text-sm flex items-center gap-1.5">
            <HiOutlinePlus className="w-3.5 h-3.5" />
            New RFQ
          </Link>
        )}
      </div>

      <div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto text-sm">
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="closed">Closed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
      ) : rfqs.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-stone-400 text-sm">No RFQs found. Create your first one.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {rfqs.map((rfq) => (
            <div key={rfq.id} className="card flex items-center justify-between hover:border-stone-300 transition-colors">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-mono text-stone-400">{rfq.rfqNumber}</span>
                  {getStatusBadge(rfq.status)}
                </div>
                <h3 className="font-medium text-stone-800">{rfq.title}</h3>
                <p className="text-xs text-stone-400 mt-1">
                  Deadline: {format(new Date(rfq.deadline), 'dd MMM yyyy')} · Vendors: {rfq.vendors?.length || 0} · Quotes: {rfq.quotationsCount || 0}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Link to={`/dashboard/rfqs/${rfq.id}`} className="p-2 text-stone-400 hover:text-amber-600 rounded">
                  <HiOutlineEye className="w-4 h-4" />
                </Link>
                {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
                  <Link to={`/dashboard/rfqs/${rfq.id}/edit`} className="p-2 text-stone-400 hover:text-amber-600 rounded">
                    <HiOutlinePencil className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RFQs;
