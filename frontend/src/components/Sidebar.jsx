import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineHome,
  HiOutlineUserGroup,
  HiOutlineDocumentText,
  HiOutlineCurrencyDollar,
  HiOutlineCheckCircle,
  HiOutlineShoppingCart,
  HiOutlineReceiptPercent,
  HiOutlineClipboardDocumentList
} from 'react-icons/hi2';

const Sidebar = () => {
  const { user } = useAuth();

  const navItems = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Dashboard', roles: ['admin', 'procurement_officer', 'manager', 'vendor'] },
    { to: '/dashboard/vendors', icon: HiOutlineUserGroup, label: 'Vendors', roles: ['admin', 'procurement_officer', 'manager'] },
    { to: '/dashboard/rfqs', icon: HiOutlineDocumentText, label: 'RFQs', roles: ['admin', 'procurement_officer', 'vendor'] },
    { to: '/dashboard/quotations', icon: HiOutlineCurrencyDollar, label: 'Quotations', roles: ['admin', 'procurement_officer', 'vendor'] },
    { to: '/dashboard/approvals', icon: HiOutlineCheckCircle, label: 'Approvals', roles: ['admin', 'procurement_officer', 'manager'] },
    { to: '/dashboard/purchase-orders', icon: HiOutlineShoppingCart, label: 'Purchase Orders', roles: ['admin', 'procurement_officer', 'vendor'] },
    { to: '/dashboard/invoices', icon: HiOutlineReceiptPercent, label: 'Invoices', roles: ['admin', 'procurement_officer', 'vendor'] },
    { to: '/dashboard/activity-logs', icon: HiOutlineClipboardDocumentList, label: 'Activity Logs', roles: ['admin', 'procurement_officer', 'manager'] }
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <aside className="w-[220px] bg-[#1a1a1a] flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-5 pt-5 pb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
            <span className="text-white font-bold text-xs">VB</span>
          </div>
          <span className="text-[15px] font-bold text-white tracking-tight">VendorBridge</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-[2px] overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/dashboard'}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-[9px] rounded-lg text-[13px] transition-all duration-150 ${
                isActive
                  ? 'bg-amber-500 text-white font-semibold shadow-md shadow-amber-500/25'
                  : 'text-[#888] hover:text-white hover:bg-white/[0.05]'
              }`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User card */}
      <NavLink
        to="/dashboard/profile"
        className="mx-3 mb-4 px-3 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center gap-3 hover:bg-white/[0.07] transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-medium text-white truncate">{user?.name}</p>
          <p className="text-[10px] text-[#666] capitalize">{user?.role?.replace('_', ' ')}</p>
        </div>
      </NavLink>
    </aside>
  );
};

export default Sidebar;
