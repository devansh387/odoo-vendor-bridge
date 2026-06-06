import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Approvals = () => {
  const { user } = useAuth();
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => { fetchApprovals(); }, [statusFilter]);

  const fetchApprovals = async () => {
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get('/approvals', { params });
      setApprovals(data.approvals);
    } catch {
      toast.error('Failed to fetch approvals');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    const remarks = prompt('Remarks (optional):') || '';
    try {
      await api.put(`/approvals/${id}/approve`, { remarks });
      toast.success('Approved');
      fetchApprovals();
    } catch {
      toast.error('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    const remarks = prompt('Reason for rejection:');
    if (!remarks) { toast.error('Rejection reason is required'); return; }
    try {
      await api.put(`/approvals/${id}/reject`, { remarks });
      toast.success('Rejected');
      fetchApprovals();
    } catch {
      toast.error('Failed to reject');
    }
  };

  const getStatusBadge = (status) => {
    const styles = { pending: 'badge-warning', approved: 'badge-success', rejected: 'badge-danger' };
    return <span className={styles[status] || 'badge-neutral'}>{status}</span>;
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <p className="text-sm text-stone-500">Review and manage procurement approvals</p>

      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto text-sm">
        <option value="">All</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>

      {loading ? (
        <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
      ) : approvals.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-stone-400 text-sm">No approvals found.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {approvals.map((a) => (
            <div key={a.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-stone-800">
                      {a.rfq?.rfqNumber} — {a.rfq?.title}
                    </span>
                    {getStatusBadge(a.status)}
                  </div>
                  <p className="text-xs text-stone-400">
                    Quote: {a.quotation?.quotationNumber} · ₹{a.quotation?.totalAmount?.toLocaleString()} · 
                    Requested by {a.requester?.name} · {format(new Date(a.createdAt), 'dd MMM yyyy')}
                  </p>
                  {a.remarks && <p className="text-xs text-stone-500 mt-1 italic">"{a.remarks}"</p>}
                </div>

                {a.status === 'pending' && (user?.role === 'manager' || user?.role === 'admin') && (
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => handleApprove(a.id)} className="btn-success text-xs py-1.5 px-3">Approve</button>
                    <button onClick={() => handleReject(a.id)} className="btn-danger text-xs py-1.5 px-3">Reject</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Approvals;
