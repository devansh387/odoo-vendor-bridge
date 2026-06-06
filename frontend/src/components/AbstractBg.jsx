const AbstractBg = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large amber blob - top right */}
      <svg className="absolute -top-20 -right-20 w-[600px] h-[500px] opacity-[0.07]" viewBox="0 0 600 500" fill="none">
        <path d="M450 50C550 80 600 200 580 320C560 440 450 490 320 470C190 450 80 400 50 280C20 160 100 60 230 40C360 20 350 20 450 50Z" fill="#f59e0b"/>
      </svg>

      {/* Dark blob - bottom right */}
      <svg className="absolute bottom-10 right-[15%] w-[280px] h-[300px] opacity-[0.04]" viewBox="0 0 280 300" fill="none">
        <path d="M140 20C200 20 260 70 270 140C280 210 250 280 180 290C110 300 40 260 20 190C0 120 80 20 140 20Z" fill="#1a1a1a"/>
      </svg>

      {/* Small orange circle - middle left */}
      <svg className="absolute top-[45%] left-[5%] w-[80px] h-[80px] opacity-[0.1]" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="35" fill="#ea580c"/>
      </svg>

      {/* Amber rounded square - top left area */}
      <svg className="absolute top-[10%] left-[8%] w-[160px] h-[160px] opacity-[0.05]" viewBox="0 0 160 160" fill="none">
        <rect x="10" y="10" width="140" height="140" rx="30" fill="#f59e0b"/>
      </svg>

      {/* Hatched lines pattern - top left */}
      <svg className="absolute top-[5%] left-[2%] w-[100px] h-[80px] opacity-[0.06]" viewBox="0 0 100 80" fill="none" stroke="#1a1a1a" strokeWidth="1.5">
        <line x1="10" y1="5" x2="90" y2="5"/><line x1="10" y1="10" x2="90" y2="10"/>
        <line x1="10" y1="15" x2="90" y2="15"/><line x1="10" y1="20" x2="90" y2="20"/>
        <line x1="10" y1="25" x2="90" y2="25"/><line x1="10" y1="30" x2="90" y2="30"/>
        <line x1="10" y1="35" x2="90" y2="35"/><line x1="10" y1="40" x2="90" y2="40"/>
        <line x1="10" y1="45" x2="85" y2="45"/><line x1="10" y1="50" x2="80" y2="50"/>
        <line x1="10" y1="55" x2="70" y2="55"/><line x1="10" y1="60" x2="55" y2="60"/>
      </svg>

      {/* Wavy lines - right middle */}
      <svg className="absolute top-[30%] right-[5%] w-[140px] h-[120px] opacity-[0.05]" viewBox="0 0 140 120" fill="none" stroke="#d97706" strokeWidth="1.2">
        <path d="M10 10 Q35 5 60 10 Q85 15 110 10 Q135 5 140 10"/>
        <path d="M10 20 Q35 15 60 20 Q85 25 110 20 Q135 15 140 20"/>
        <path d="M10 30 Q35 25 60 30 Q85 35 110 30 Q135 25 140 30"/>
        <path d="M10 40 Q35 35 60 40 Q85 45 110 40 Q135 35 140 40"/>
        <path d="M10 50 Q35 45 60 50 Q85 55 110 50 Q135 45 140 50"/>
        <path d="M10 60 Q35 55 60 60 Q85 65 110 60 Q135 55 140 60"/>
        <path d="M10 70 Q35 65 60 70 Q85 75 110 70 Q135 65 140 70"/>
        <path d="M10 80 Q35 75 60 80 Q85 85 110 80 Q135 75 140 80"/>
      </svg>

      {/* Dots cluster - bottom left */}
      <svg className="absolute bottom-[15%] left-[10%] w-[120px] h-[120px] opacity-[0.06]" viewBox="0 0 120 120" fill="#166534">
        {Array.from({length: 40}).map((_, i) => (
          <circle key={i} cx={15 + Math.random() * 90} cy={15 + Math.random() * 90} r={1 + Math.random() * 2} />
        ))}
      </svg>

      {/* Large amber blob - bottom left */}
      <svg className="absolute -bottom-32 -left-20 w-[400px] h-[350px] opacity-[0.04]" viewBox="0 0 400 350" fill="none">
        <path d="M200 30C300 10 380 80 390 180C400 280 340 340 240 340C140 340 40 300 20 200C0 100 100 50 200 30Z" fill="#f59e0b"/>
      </svg>

      {/* Organic pattern squares - center area */}
      <svg className="absolute top-[55%] left-[40%] w-[80px] h-[80px] opacity-[0.04]" viewBox="0 0 80 80" fill="none" stroke="#1a1a1a" strokeWidth="1">
        <path d="M10 10 Q20 5 30 12 Q40 8 50 15 Q60 10 70 10 L70 70 Q60 75 50 68 Q40 72 30 65 Q20 70 10 70Z"/>
        <path d="M20 20 Q30 18 40 25 Q50 20 60 22 L60 60 Q50 63 40 58 Q30 62 20 58Z"/>
      </svg>
    </div>
  );
};

export default AbstractBg;
