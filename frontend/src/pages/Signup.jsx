import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'procurement_officer', phone: '' });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await signup(form);
      toast.success('Account created');
      window.location.href = '/dashboard';
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Visual Side */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber-500/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-orange-600/15 blur-[100px]"></div>
          <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-yellow-400/10 blur-[80px]"></div>
        </div>

        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            <span className="text-xs text-white/40 font-medium uppercase tracking-widest">Join VendorBridge</span>
          </div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Start managing<br />procurement<br /><span className="text-amber-400">in minutes.</span>
          </h2>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-10">
            Create your account and get instant access to the full procurement workflow — vendors, RFQs, approvals, POs, and invoices.
          </p>

          {/* Feature list */}
          <div className="space-y-4">
            {[
              { icon: '⚡', text: 'Instant setup — no credit card required' },
              { icon: '🔒', text: 'Role-based access for your entire team' },
              { icon: '📄', text: 'PDF invoices with one-click email' },
              { icon: '📊', text: 'Real-time analytics & activity logs' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-lg">{f.icon}</span>
                <span className="text-[13px] text-white/40">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Signup Form */}
      <div className="flex-1 flex items-center justify-center bg-[#0f0f0f] relative overflow-y-auto py-10">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]"></div>

        <div className="w-full max-w-[340px] px-6 relative z-10">
          <Link to="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-white font-bold text-sm">VB</span>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">VendorBridge</span>
          </Link>

          <h1 className="text-2xl font-bold text-white mb-1">Create account</h1>
          <p className="text-[13px] text-white/30 mb-7">Get started in 30 seconds.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="John Doe" required />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="name@company.com" required />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="+91 98765 43210" />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]">
                <option value="procurement_officer" className="bg-[#1a1a1a]">Procurement Officer</option>
                <option value="vendor" className="bg-[#1a1a1a]">Vendor</option>
                <option value="manager" className="bg-[#1a1a1a]">Manager / Approver</option>
                <option value="admin" className="bg-[#1a1a1a]">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="Min 6 characters" minLength={6} required />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold py-3 rounded-lg transition-all shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 cursor-pointer text-[14px] mt-1">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating...
                </span>
              ) : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-white/20">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
