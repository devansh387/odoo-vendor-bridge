import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative bg-[#fdf8f0]">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Large amber blob top-right */}
          <div className="absolute -top-32 -right-32 w-[500px] h-[450px] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-amber-400/[0.08]"></div>
          {/* Dark blob bottom-right */}
          <div className="absolute bottom-[-10%] right-[10%] w-[250px] h-[280px] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-stone-900/[0.04]"></div>
          {/* Small orange dot */}
          <div className="absolute top-[40%] left-[3%] w-16 h-16 rounded-full bg-orange-500/[0.08]"></div>
          {/* Amber blob bottom-left */}
          <div className="absolute -bottom-20 -left-20 w-[350px] h-[300px] rounded-[50%_50%_40%_60%/60%_40%_50%_50%] bg-amber-500/[0.06]"></div>
          {/* Dotted texture top-left */}
          <div className="absolute top-[8%] left-[5%] w-[100px] h-[70px] opacity-[0.08]" style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1a 1px, transparent 1px)',
            backgroundSize: '8px 8px'
          }}></div>
          {/* Wavy lines right side */}
          <svg className="absolute top-[25%] right-[3%] w-[120px] h-[100px] opacity-[0.06]" viewBox="0 0 120 100" fill="none" stroke="#b45309" strokeWidth="1.5">
            <path d="M5 15 Q30 8 60 15 Q90 22 115 15"/>
            <path d="M5 30 Q30 23 60 30 Q90 37 115 30"/>
            <path d="M5 45 Q30 38 60 45 Q90 52 115 45"/>
            <path d="M5 60 Q30 53 60 60 Q90 67 115 60"/>
            <path d="M5 75 Q30 68 60 75 Q90 82 115 75"/>
            <path d="M5 90 Q30 83 60 90 Q90 97 115 90"/>
          </svg>
          {/* Hatched lines top-left corner */}
          <svg className="absolute top-[3%] left-[1%] w-[80px] h-[60px] opacity-[0.07] rotate-[-20deg]" viewBox="0 0 80 60" fill="none" stroke="#292524" strokeWidth="1.2">
            <line x1="5" y1="5" x2="70" y2="5"/><line x1="5" y1="10" x2="70" y2="10"/>
            <line x1="5" y1="15" x2="65" y2="15"/><line x1="5" y1="20" x2="60" y2="20"/>
            <line x1="5" y1="25" x2="55" y2="25"/><line x1="5" y1="30" x2="50" y2="30"/>
            <line x1="5" y1="35" x2="40" y2="35"/><line x1="5" y1="40" x2="30" y2="40"/>
          </svg>
          {/* Green dots cluster bottom-left */}
          <svg className="absolute bottom-[20%] left-[12%] w-[90px] h-[90px] opacity-[0.07]" viewBox="0 0 90 90" fill="#166534">
            <circle cx="15" cy="20" r="2"/><circle cx="30" cy="10" r="1.5"/><circle cx="45" cy="25" r="2.5"/>
            <circle cx="60" cy="15" r="1.8"/><circle cx="75" cy="30" r="2"/><circle cx="20" cy="45" r="1.5"/>
            <circle cx="40" cy="50" r="2"/><circle cx="55" cy="40" r="1.8"/><circle cx="70" cy="55" r="2.2"/>
            <circle cx="25" cy="65" r="1.5"/><circle cx="50" cy="70" r="2"/><circle cx="65" cy="65" r="1.8"/>
            <circle cx="35" cy="80" r="1.5"/><circle cx="55" cy="85" r="2"/><circle cx="80" cy="75" r="1.5"/>
          </svg>
          {/* Rounded amber square middle */}
          <div className="absolute top-[60%] right-[25%] w-[100px] h-[100px] rounded-[20px] bg-amber-400/[0.05] rotate-12"></div>
        </div>

        <Header />
        <main className="flex-1 overflow-y-auto px-8 py-6 relative z-[1]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
