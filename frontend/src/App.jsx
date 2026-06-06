import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Vendors from './pages/Vendors';
import VendorForm from './pages/VendorForm';
import RFQs from './pages/RFQs';
import RFQForm from './pages/RFQForm';
import RFQDetail from './pages/RFQDetail';
import Quotations from './pages/Quotations';
import QuotationForm from './pages/QuotationForm';
import QuotationCompare from './pages/QuotationCompare';
import Approvals from './pages/Approvals';
import PurchaseOrders from './pages/PurchaseOrders';
import PurchaseOrderDetail from './pages/PurchaseOrderDetail';
import Invoices from './pages/Invoices';
import InvoiceDetail from './pages/InvoiceDetail';
import ActivityLogs from './pages/ActivityLogs';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen text-sm text-stone-400">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '6px', background: '#292524', color: '#fff', fontSize: '13px' } }} />
        <Routes>
          <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="vendors" element={<Vendors />} />
            <Route path="vendors/new" element={<VendorForm />} />
            <Route path="vendors/:id/edit" element={<VendorForm />} />
            <Route path="rfqs" element={<RFQs />} />
            <Route path="rfqs/new" element={<RFQForm />} />
            <Route path="rfqs/:id" element={<RFQDetail />} />
            <Route path="rfqs/:id/edit" element={<RFQForm />} />
            <Route path="quotations" element={<Quotations />} />
            <Route path="quotations/new/:rfqId" element={<QuotationForm />} />
            <Route path="quotations/compare/:rfqId" element={<QuotationCompare />} />
            <Route path="approvals" element={<Approvals />} />
            <Route path="purchase-orders" element={<PurchaseOrders />} />
            <Route path="purchase-orders/:id" element={<PurchaseOrderDetail />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="invoices/:id" element={<InvoiceDetail />} />
            <Route path="activity-logs" element={<ActivityLogs />} />
          </Route>
          {/* Catch all - redirect to landing */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
