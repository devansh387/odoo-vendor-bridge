import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Logged in');
      window.location.href = '/dashboard';
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Visual Side */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-[#0a0a0a]">
        {/* Mesh gradient background */}
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber-500/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-orange-600/15 blur-[100px]"></div>
          <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-yellow-400/10 blur-[80px]"></div>
          <div className="absolute bottom-[30%] left-[30%] w-[200px] h-[200px] rounded-full bg-rose-500/10 blur-[60px]"></div>
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>

        {/* Floating cards */}
        <div className="absolute top-[15%] left-[10%] bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5 w-[240px] rotate-[-3deg] animate-float-slow">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-white/70 text-xs font-medium">PO Approved</span>
          </div>
          <p className="text-white/40 text-[11px]">PO-00042 — ₹4,85,000</p>
          <p className="text-white/20 text-[10px] mt-1">TechSupply India Pvt Ltd</p>
        </div>

        <div className="absolute top-[45%] right-[8%] bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5 w-[220px] rotate-[2deg] animate-float-slower">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <span className="text-white/70 text-xs font-medium">New Invoice</span>
          </div>
          <p className="text-white/40 text-[11px]">INV-00128 generated</p>
          <p className="text-white/20 text-[10px] mt-1">₹21,90,375 — Paid</p>
        </div>

        <div className="absolute bottom-[20%] left-[15%] bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5 w-[200px] rotate-[1deg] animate-float-slow">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <span className="text-white/70 text-xs font-medium">5 Vendors</span>
          </div>
          <p className="text-white/40 text-[11px]">Active & ready for RFQs</p>
        </div>

        {/* Main text */}
        <div className="relative z-10 flex flex-col justify-end p-12 pb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            <span className="text-xs text-white/40 font-medium uppercase tracking-widest">Procurement ERP</span>
          </div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Your entire<br />procurement workflow.<br /><span className="text-amber-400">One platform.</span>
          </h2>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed">
            From vendor onboarding to invoice generation — manage everything with real-time tracking and role-based access.
          </p>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-8">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-[#0a0a0a] flex items-center justify-center text-[9px] text-white font-bold">D</div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 border-2 border-[#0a0a0a] flex items-center justify-center text-[9px] text-white font-bold">P</div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 border-2 border-[#0a0a0a] flex items-center justify-center text-[9px] text-white font-bold">R</div>
              </div>
              <span className="text-[11px] text-white/30">Team collaboration</span>
            </div>
            <div className="h-4 w-px bg-white/10"></div>
            <span className="text-[11px] text-white/30">4 role types</span>
            <div className="h-4 w-px bg-white/10"></div>
            <span className="text-[11px] text-white/30">PDF & Email</span>
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-[#0f0f0f] relative">
        {/* Subtle gradient */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]"></div>

        <div className="w-full max-w-[340px] px-6 relative z-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-white font-bold text-sm">VB</span>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">VendorBridge</span>
          </Link>

          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-[13px] text-white/30 mb-8">Sign in to continue to your dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="admin@vendorbridge.com"
                required
                autoFocus
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-white/50 mb-1.5 uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-white/20 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 outline-none transition-all text-[14px]"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold py-3 rounded-lg transition-all shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 cursor-pointer text-[14px]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </span>
              ) : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-center text-[13px] text-white/20">
            Don't have an account?{' '}
            <Link to="/signup" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
              Get started
            </Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-8 p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
            <p className="text-[10px] text-white/30 uppercase tracking-wider font-medium mb-2">Demo Credentials</p>
            <div className="space-y-1">
              <p className="text-[11px] text-white/40 font-mono">admin@vendorbridge.com</p>
              <p className="text-[11px] text-white/40 font-mono">admin123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
