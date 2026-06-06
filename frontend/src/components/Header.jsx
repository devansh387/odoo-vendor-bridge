import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { HiOutlineArrowRightOnRectangle, HiOutlineUser } from 'react-icons/hi2';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/dashboard/vendors': 'Vendors',
  '/dashboard/rfqs': 'RFQs',
  '/dashboard/quotations': 'Quotations',
  '/dashboard/approvals': 'Approvals',
  '/dashboard/purchase-orders': 'Purchase Orders',
  '/dashboard/invoices': 'Invoices',
  '/dashboard/activity-logs': 'Activity Logs',
  '/dashboard/profile': 'Profile'
};

const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const currentTitle = pageTitles[location.pathname] || '';

  return (
    <header className="bg-white border-b border-[#eee] px-8 py-3.5 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-[#333]">{currentTitle}</h2>
      <div className="flex items-center gap-1">
        <Link
          to="/dashboard/profile"
          className="p-2 text-[#999] hover:text-[#333] rounded-lg hover:bg-[#f5f5f5] transition-colors"
          title="Profile"
        >
          <HiOutlineUser className="w-[18px] h-[18px]" />
        </Link>
        <button
          onClick={handleLogout}
          className="p-2 text-[#999] hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
          title="Logout"
        >
          <HiOutlineArrowRightOnRectangle className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
};

export default Header;
