const PETALS = [
  { left: '6%', dur: '15s', delay: '0s', drift: '22px', color: '#E8C5BE', size: 9 },
  { left: '19%', dur: '18s', delay: '3s', drift: '-18px', color: '#F3DFB1', size: 7 },
  { left: '34%', dur: '16s', delay: '6s', drift: '26px', color: '#FFFDF7', size: 8 },
  { left: '62%', dur: '19s', delay: '2s', drift: '-24px', color: '#E8C5BE', size: 8 },
  { left: '78%', dur: '14s', delay: '5s', drift: '18px', color: '#F3DFB1', size: 9 },
  { left: '91%', dur: '17s', delay: '1s', drift: '-20px', color: '#FFFDF7', size: 7 },
];

/**
 * Featherlight CSS-only drifting jasmine & blush petals (60fps on mobile).
 */
export default function FallingPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="petal-float absolute -top-6 rounded-full opacity-0"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.62)}px`,
            backgroundColor: p.color,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift-x': p.drift,
            boxShadow: '0 1px 4px rgba(181,141,71,0.18)',
          }}
        />
      ))}
    </div>
  );
}
