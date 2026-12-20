const PETALS = [
  { left: '6%', dur: '13s', delay: '0s', dx: '22px', size: 10, color: '#E8B7BD' },
  { left: '19%', dur: '16s', delay: '3s', dx: '-18px', size: 8, color: '#F3DFB1' },
  { left: '34%', dur: '14s', delay: '5s', dx: '24px', size: 9, color: '#FDF6EE' },
  { left: '58%', dur: '17s', delay: '2s', dx: '-22px', size: 9, color: '#E8B7BD' },
  { left: '76%', dur: '12s', delay: '4s', dx: '18px', size: 10, color: '#F3DFB1' },
  { left: '91%', dur: '15s', delay: '1s', dx: '-16px', size: 8, color: '#E8B7BD' },
];

export function MarigoldToran({ className = 'w-full' }) {
  return (
    <svg viewBox="0 0 420 50" className={`pointer-events-none select-none ${className}`} fill="none" aria-hidden="true">
      <path d="M0 0 Q70 36 140 8 Q210 38 280 8 Q350 36 420 0" stroke="#B88D3E" strokeWidth="1" opacity="0.7" />
      {[36, 70, 104, 174, 210, 246, 316, 350, 384].map((x, i) => (
        <g key={x} className="bell-sway" style={{ animationDelay: `${i * 0.25}s` }}>
          <line x1={x} y1={0} x2={x} y2={22 + (i % 3) * 8} stroke="#B88D3E" strokeWidth="0.75" opacity="0.7" />
          <circle cx={x} cy={24 + (i % 3) * 8} r="4.5" fill={i % 2 === 0 ? '#E8B7BD' : '#DFC180'} />
          <circle cx={x} cy={24 + (i % 3) * 8} r="1.8" fill="#FFFBF6" />
        </g>
      ))}
    </svg>
  );
}

export function GoldenMandala({ className = 'h-72 w-72', opacity = 0.2 }) {
  return (
    <svg viewBox="0 0 260 260" className={`pointer-events-none select-none ${className}`} style={{ opacity }} fill="none" aria-hidden="true">
      <circle cx="130" cy="130" r="118" stroke="#B88D3E" strokeWidth="0.8" strokeDasharray="3 5" />
      <circle cx="130" cy="130" r="102" stroke="#B88D3E" strokeWidth="0.9" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 130 130)`}>
          <path d="M130 22 C138 40 138 56 130 68 C122 56 122 40 130 22 Z" stroke="#B88D3E" strokeWidth="0.8" />
        </g>
      ))}
      <circle cx="130" cy="130" r="24" stroke="#B88D3E" strokeWidth="0.9" />
    </svg>
  );
}

export function GoldSparkleShower() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="sparkle-drop absolute -top-6 rounded-full opacity-0"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.6)}px`,
            backgroundColor: p.color,
            '--dur': p.dur,
            '--delay': p.delay,
            '--dx': p.dx,
          }}
        />
      ))}
    </div>
  );
}
