import { Link } from 'react-router-dom';
import { useScreenSize } from '@/hooks/use-screen-size';
import { PixelTrail } from '@/components/ui/pixel-trail';
import { GooeyFilter } from '@/components/ui/gooey-filter';

const Landing = () => {
  const screenSize = useScreenSize();

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section with Impressionist Background */}
      <section className="relative w-full h-screen flex flex-col">
        {/* Background Image - Impressionist painting */}
        <img
          src="https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        {/* Gooey pixel trail effect */}
        <GooeyFilter id="gooey-filter-pixel-trail" strength={5} />
        <div
          className="absolute inset-0 z-[1]"
          style={{ filter: "url(#gooey-filter-pixel-trail)" }}
        >
          <PixelTrail
            pixelSize={screenSize.lessThan('md') ? 24 : 32}
            fadeDuration={0}
            delay={500}
            pixelClassName="bg-white"
          />
        </div>

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">VB</span>
            </div>
            <span className="text-lg font-bold tracking-tight">VendorBridge.</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors">Workflow</a>
            <a href="#roles" className="hover:text-white transition-colors">Roles</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-white/70 hover:text-white transition-colors">Sign in</Link>
            <Link to="/signup" className="text-sm bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md transition-colors font-medium">
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
            Procurement<br />
            <span className="text-amber-400">simplified.</span>
          </h1>
          <p className="text-base md:text-lg text-white/60 max-w-md mb-10 leading-relaxed">
            Manage vendors, RFQs, quotations, approvals, purchase orders and invoices — all in one place.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/signup" className="bg-amber-500 hover:bg-amber-600 text-white px-7 py-3 rounded-md font-medium transition-colors">
              Get Started
            </Link>
            <a href="#workflow" className="text-white/50 hover:text-white text-sm flex items-center gap-2 transition-colors">
              How it works →
            </a>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-[2]"></div>
      </section>

      {/* Features */}
      <section id="features" className="bg-black py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Everything you need.</h2>
          <p className="text-white/40 mb-14 max-w-md">End-to-end procurement management in one clean interface.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Vendor Management', desc: 'Register vendors, track status, categories and GST details.' },
              { title: 'RFQ Creation', desc: 'Items, quantities, deadlines — assign to multiple vendors at once.' },
              { title: 'Quotation Comparison', desc: 'Side-by-side quotes with lowest price auto-highlighted.' },
              { title: 'Approval Workflow', desc: 'Manager approve/reject with remarks and full audit trail.' },
              { title: 'Purchase Orders', desc: 'Auto-generated POs with GST calculations from approved quotes.' },
              { title: 'Invoice & Email', desc: 'PDF invoices — download, print, or send directly via email.' },
            ].map((f, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-6 hover:border-white/10 transition-colors">
                <h3 className="font-semibold text-white mb-2 text-sm">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">How it works.</h2>
          <p className="text-white/40 mb-14">8-step procurement workflow.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Create RFQ', desc: 'Define items, assign vendors' },
              { step: '02', title: 'Get Quotes', desc: 'Vendors submit pricing' },
              { step: '03', title: 'Compare', desc: 'Review side-by-side' },
              { step: '04', title: 'Approve', desc: 'Manager approves best' },
              { step: '05', title: 'Generate PO', desc: 'Auto-created from quote' },
              { step: '06', title: 'Invoice', desc: 'Generate from PO' },
              { step: '07', title: 'Send', desc: 'Email or print invoice' },
              { step: '08', title: 'Track', desc: 'Logs & analytics' },
            ].map((s, i) => (
              <div key={i} className="p-5 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <span className="text-2xl font-bold text-white/10">{s.step}</span>
                <h3 className="font-semibold text-white mt-1 text-sm">{s.title}</h3>
                <p className="text-xs text-white/30 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="py-24 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-14">Built for every role.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { role: 'Admin', perms: ['Manage users & vendors', 'View analytics', 'Full system access'] },
              { role: 'Procurement Officer', perms: ['Create RFQs', 'Compare quotes', 'Generate POs & invoices'] },
              { role: 'Vendor', perms: ['Submit quotations', 'Track RFQ status', 'View purchase orders'] },
              { role: 'Manager', perms: ['Approve/reject requests', 'Monitor workflows', 'Review analytics'] },
            ].map((r, i) => (
              <div key={i} className="p-5 rounded-lg border border-white/[0.06]">
                <h3 className="font-semibold text-amber-400 mb-3 text-sm">{r.role}</h3>
                <ul className="space-y-1.5">
                  {r.perms.map((p, j) => (
                    <li key={j} className="text-xs text-white/40 flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to streamline procurement?</h2>
          <p className="text-white/40 mb-8">Create an account and start managing in minutes.</p>
          <Link to="/signup" className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-md font-medium transition-colors inline-block">
            Get Started — Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">VB</span>
            </div>
            <span className="text-sm font-semibold">VendorBridge</span>
          </div>
          <p className="text-xs text-white/20">Procurement & Vendor Management ERP</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
