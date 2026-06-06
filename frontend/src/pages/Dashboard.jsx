import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import {
  HiOutlineUserGroup,
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlineShoppingCart,
  HiOutlineReceiptPercent,
  HiOutlineCurrencyDollar,
  HiArrowTrendingUp,
  HiOutlinePlusCircle
} from 'react-icons/hi2';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDashboard(); }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      setData(data);
    } catch (error) {
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-[3px] border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[13px] text-[#999]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};

  const statCards = [
    { label: 'Total Vendors', value: stats.totalVendors || 0, icon: HiOutlineUserGroup, color: '#6366f1', bg: '#eef2ff' },
    { label: 'Active RFQs', value: stats.activeRFQs || 0, icon: HiOutlineDocumentText, color: '#8b5cf6', bg: '#f5f3ff' },
    { label: 'Pending Approvals', value: stats.pendingApprovals || 0, icon: HiOutlineCheckCircle, color: '#f59e0b', bg: '#fffbeb', highlight: true },
    { label: 'Purchase Orders', value: stats.totalPOs || 0, icon: HiOutlineShoppingCart, color: '#10b981', bg: '#ecfdf5' },
    { label: 'Invoices', value: stats.totalInvoices || 0, icon: HiOutlineReceiptPercent, color: '#ef4444', bg: '#fef2f2' },
    { label: 'Quotations', value: stats.totalQuotations || 0, icon: HiOutlineCurrencyDollar, color: '#06b6d4', bg: '#ecfeff' },
  ];

  return (
    <div className="space-y-7 max-w-[1100px]">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-[#111]">
            Hi, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-[13px] text-[#888] mt-0.5">Here's your procurement overview for today.</p>
        </div>
        {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
          <Link
            to="/dashboard/rfqs/new"
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-[13px] font-medium px-5 py-2.5 rounded-lg shadow-md shadow-amber-500/20 transition-all hover:shadow-lg hover:shadow-amber-500/30"
          >
            <HiOutlinePlusCircle className="w-4 h-4" />
            New RFQ
          </Link>
        )}
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className={`relative overflow-hidden rounded-xl p-4 border transition-all hover:shadow-md hover:-translate-y-0.5 ${
              stat.highlight
                ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'
                : 'bg-white border-[#eee] hover:border-[#ddd]'
            }`}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
              style={{ backgroundColor: stat.bg }}
            >
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <p className={`text-[26px] font-bold leading-none ${stat.highlight ? 'text-amber-600' : 'text-[#111]'}`}>
              {stat.value}
            </p>
            <p className={`text-[11px] mt-1.5 font-medium ${stat.highlight ? 'text-amber-500' : 'text-[#999]'}`}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      {(user?.role === 'admin' || user?.role === 'procurement_officer') && (
        <div className="flex gap-2 flex-wrap">
          <Link to="/dashboard/vendors/new" className="text-[12px] font-medium text-[#555] bg-white border border-[#e5e5e5] hover:border-[#ccc] hover:bg-[#fafafa] px-4 py-2 rounded-lg transition-colors">
            + Add Vendor
          </Link>
          <Link to="/dashboard/purchase-orders" className="text-[12px] font-medium text-[#555] bg-white border border-[#e5e5e5] hover:border-[#ccc] hover:bg-[#fafafa] px-4 py-2 rounded-lg transition-colors">
            Purchase Orders
          </Link>
          <Link to="/dashboard/approvals" className="text-[12px] font-medium text-[#555] bg-white border border-[#e5e5e5] hover:border-[#ccc] hover:bg-[#fafafa] px-4 py-2 rounded-lg transition-colors">
            View Approvals
          </Link>
          <Link to="/dashboard/invoices" className="text-[12px] font-medium text-[#555] bg-white border border-[#e5e5e5] hover:border-[#ccc] hover:bg-[#fafafa] px-4 py-2 rounded-lg transition-colors">
            Invoices
          </Link>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Monthly Orders Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#eee] p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[14px] font-semibold text-[#222]">Monthly Orders</h3>
              <p className="text-[11px] text-[#999] mt-0.5">Purchase order volume over time</p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <HiArrowTrendingUp className="w-3.5 h-3.5" />
              Trend
            </div>
          </div>
          {data?.monthlyTrends?.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={data.monthlyTrends}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="_id" tick={{ fontSize: 10, fill: '#999' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#999' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #eee',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                  }}
                />
                <Area type="monotone" dataKey="count" stroke="#f59e0b" strokeWidth={2.5} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#f5f5f5] rounded-full flex items-center justify-center mx-auto mb-3">
                  <HiOutlineShoppingCart className="w-5 h-5 text-[#ccc]" />
                </div>
                <p className="text-[12px] text-[#aaa]">No order data yet.</p>
                <p className="text-[11px] text-[#ccc] mt-0.5">Create RFQs to get started</p>
              </div>
            </div>
          )}
        </div>

        {/* Recent POs */}
        <div className="bg-white rounded-xl border border-[#eee] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-[#222]">Recent POs</h3>
            <Link to="/dashboard/purchase-orders" className="text-[11px] text-amber-500 hover:text-amber-600 font-medium">
              View all →
            </Link>
          </div>
          {data?.recentPOs?.length > 0 ? (
            <div className="space-y-1">
              {data.recentPOs.slice(0, 5).map((po) => (
                <Link
                  key={po.id}
                  to={`/dashboard/purchase-orders/${po.id}`}
                  className="flex items-center justify-between py-2.5 px-3 -mx-3 rounded-lg hover:bg-[#f8f8f8] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#f5f5f5] rounded-lg flex items-center justify-center group-hover:bg-amber-50 transition-colors">
                      <HiOutlineShoppingCart className="w-3.5 h-3.5 text-[#bbb] group-hover:text-amber-500 transition-colors" />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-[#333]">{po.poNumber}</p>
                      <p className="text-[10px] text-[#aaa]">{po.vendor?.company || po.vendor?.name}</p>
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-[#333]">₹{po.totalAmount?.toLocaleString()}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="h-[180px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-10 h-10 bg-[#f5f5f5] rounded-full flex items-center justify-center mx-auto mb-2">
                  <HiOutlineReceiptPercent className="w-4 h-4 text-[#ccc]" />
                </div>
                <p className="text-[12px] text-[#aaa]">No POs yet.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Invoices */}
      {data?.recentInvoices?.length > 0 && (
        <div className="bg-white rounded-xl border border-[#eee] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-[#222]">Recent Invoices</h3>
            <Link to="/dashboard/invoices" className="text-[11px] text-amber-500 hover:text-amber-600 font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.recentInvoices.slice(0, 3).map((inv) => (
              <Link
                key={inv.id}
                to={`/dashboard/invoices/${inv.id}`}
                className="p-4 rounded-lg border border-[#f0f0f0] hover:border-[#ddd] hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono text-[#888]">{inv.invoiceNumber}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    inv.status === 'paid' ? 'bg-emerald-50 text-emerald-600' :
                    inv.status === 'sent' ? 'bg-blue-50 text-blue-600' :
                    'bg-[#f5f5f5] text-[#888]'
                  }`}>{inv.status}</span>
                </div>
                <p className="text-[15px] font-bold text-[#111]">₹{inv.totalAmount?.toLocaleString()}</p>
                <p className="text-[11px] text-[#aaa] mt-1">{inv.vendor?.company || inv.vendor?.name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
