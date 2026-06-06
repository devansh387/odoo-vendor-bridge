import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [moduleFilter, setModuleFilter] = useState('');

  useEffect(() => { fetchLogs(); }, [moduleFilter]);

  const fetchLogs = async () => {
    try {
      const params = {};
      if (moduleFilter) params.module = moduleFilter;
      const { data } = await api.get('/activity-logs', { params });
      setLogs(data.logs);
    } catch {
      toast.error('Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <p className="text-sm text-stone-500">Audit trail for all actions</p>

      <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="input-field w-auto text-sm">
        <option value="">All Modules</option>
        <option value="auth">Auth</option>
        <option value="vendor">Vendors</option>
        <option value="rfq">RFQs</option>
        <option value="quotation">Quotations</option>
        <option value="approval">Approvals</option>
        <option value="purchase_order">Purchase Orders</option>
        <option value="invoice">Invoices</option>
      </select>

      <div className="bg-white border border-stone-200 rounded-lg divide-y divide-stone-50">
        {loading ? (
          <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
        ) : logs.length === 0 ? (
          <p className="text-center py-10 text-sm text-stone-400">No logs found.</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex items-center gap-3 px-4 py-3 text-sm">
              <div className="w-7 h-7 bg-stone-100 rounded-full flex items-center justify-center shrink-0">
                <span className="text-[10px] font-medium text-stone-500">{log.module?.charAt(0)?.toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-stone-700 truncate">{log.description}</p>
                <p className="text-xs text-stone-400">
                  {log.user?.name} · {log.module?.replace('_', ' ')} · {format(new Date(log.createdAt), 'dd MMM yyyy HH:mm')}
                </p>
              </div>
              <span className="badge-neutral text-[10px] shrink-0">{log.action}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
