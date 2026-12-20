import { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Bespoke crisp vector heritage artwork for Priya & Akash — "Maharaja Patrika".
 * Strictly locked palette: Terracotta Vermilion (#C84B2A / #9E2D20),
 * Deep Sindoor Wine (#4B1018 / #2B070B), Warm Antique Cream (#FFF5DE / #FAF0DC),
 * Butter Gold (#FFE299 / #C59B38 / #F29F18). Zero stray green.
 */

const STARS = [
  { x: 24, y: 36, r: 1.4, d: 0 },
  { x: 68, y: 22, r: 1.1, d: 0.7 },
  { x: 112, y: 54, r: 1.6, d: 1.2 },
  { x: 158, y: 26, r: 1.0, d: 0.4 },
  { x: 214, y: 42, r: 1.5, d: 1.8 },
  { x: 266, y: 18, r: 1.2, d: 0.9 },
  { x: 318, y: 48, r: 1.6, d: 1.5 },
  { x: 374, y: 28, r: 1.1, d: 0.2 },
  { x: 424, y: 52, r: 1.5, d: 1.1 },
  { x: 470, y: 24, r: 1.2, d: 0.6 },
  { x: 48, y: 92, r: 1.0, d: 1.6 },
  { x: 96, y: 118, r: 1.3, d: 0.5 },
  { x: 392, y: 108, r: 1.3, d: 1.4 },
  { x: 452, y: 86, r: 1.1, d: 0.8 },
  { x: 192, y: 82, r: 0.9, d: 2.0 },
  { x: 342, y: 78, r: 1.0, d: 1.3 },
];

export function CornerFiligree({ className = '' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={`pointer-events-none h-8 w-8 text-[#FFE299] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 42 V16 Q2 2 16 2 H42" stroke="currentColor" strokeWidth="1.05" />
      <path d="M7.5 42 V19 Q7.5 7.5 19 7.5 H42" stroke="currentColor" strokeWidth="0.6" opacity="0.65" />
      <path
        d="M12 12 Q18 10 20 4 Q22 10 28 12 Q22 14 20 20 Q18 14 12 12 Z"
        fill="currentColor"
        opacity="0.72"
      />
      <circle cx="19.5" cy="12" r="1.4" fill="#4B1018" />
    </svg>
  );
}

/**
 * Interactive Day / Night Jaipur Palace & Fairy-Light Sky Backdrop for Hero.
 * Smoothly morphs between Golden-Hour Festive Day & Starlit Royal Night.
 */
export function JharokhaSkyScene({ isNight = false }) {
  const u = useId().replace(/:/g, '');
  const fairyPts = [
    [0, 12],
    [130, 54],
    [260, 18],
    [390, 54],
    [520, 12],
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ clipPath: 'inset(0)', contain: 'paint' }}
      aria-hidden="true"
    >
      {/* Animated Sky Gradient Layer */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isNight ? 0 : 1,
          background:
            'radial-gradient(circle at 50% 24%, #F2B249 0%, #D96528 38%, #A6331F 76%, #6E1A16 100%)',
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isNight ? 1 : 0,
          background:
            'radial-gradient(ellipse 85% 58% at 50% 18%, #6B1A24 0%, #3D0C14 48%, #1C0508 100%)',
        }}
      />

      {/* Crisp unclipped Night Mode Crescent Moon in open upper-right sky pocket */}
      <div
        className="pointer-events-none absolute right-5 top-[86px] z-[2] transition-all duration-700"
        style={{
          opacity: isNight ? 1 : 0,
          transform: isNight ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.85)',
        }}
      >
        <div
          className="absolute -inset-6 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,245,222,0.38) 0%, rgba(255,226,153,0.12) 48%, transparent 72%)',
          }}
        />
        <svg viewBox="0 0 48 48" className="relative h-9 w-9 drop-shadow-[0_0_10px_rgba(255,245,222,0.55)]" fill="none">
          <path
            d="M30 6 A17 17 0 1 0 42 35 A13.5 13.5 0 1 1 30 6 Z"
            fill="#FFF5DE"
          />
        </svg>
      </div>

      {/* Subtle Diamond Brocade Overlay */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M24 2 L46 24 L24 46 L2 24 Z' fill='none' stroke='%23FFE299' stroke-opacity='0.09' stroke-width='0.8'/%3E%3Ccircle cx='24' cy='24' r='1.6' fill='%23FFE299' fill-opacity='0.14'/%3E%3C/svg%3E\")",
        }}
      />

      <svg
        viewBox="0 0 520 820"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id={`${u}sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FFE299" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F29F18" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${u}moon`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5DE" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FFE299" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFE299" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* DAY: Radiant Golden Sun + Rotating Halo Rays */}
        <g style={{ opacity: isNight ? 0 : 1, transition: 'opacity 700ms ease' }}>
          <circle cx="260" cy="185" r="145" fill={`url(#${u}sun)`} />
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '260px', originY: '185px' }}
            opacity="0.22"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={i}
                x1="260"
                y1="30"
                x2="260"
                y2="92"
                stroke="#FFF5DE"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${i * 22.5} 260 185)`}
              />
            ))}
          </motion.g>
          {/* Soaring stylized birds */}
          <path d="M98 118 Q106 110 114 118 Q122 110 130 118" fill="none" stroke="#FFF5DE" strokeWidth="1.5" opacity="0.6" />
          <path d="M132 132 Q137 127 142 132 Q147 127 152 132" fill="none" stroke="#FFF5DE" strokeWidth="1.2" opacity="0.45" />
          <path d="M394 128 Q401 121 408 128 Q415 121 422 128" fill="none" stroke="#FFF5DE" strokeWidth="1.4" opacity="0.55" />
          {/* Soft paper-cut clouds */}
          <motion.path
            animate={{ x: [-8, 12, -8] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            d="M36 164 Q56 146 82 154 Q102 142 126 156 Q142 154 148 168 H28 Q30 164 36 164 Z"
            fill="#FFF5DE"
            opacity="0.16"
          />
          <motion.path
            animate={{ x: [10, -10, 10] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            d="M372 184 Q396 166 422 174 Q444 162 466 176 Q486 174 494 188 H364 Q366 184 372 184 Z"
            fill="#FFF5DE"
            opacity="0.14"
          />
        </g>

        {/* NIGHT: Twinkling Stars + Fairy-Light Canopy + Floating Lanterns */}
        <g style={{ opacity: isNight ? 1 : 0, transition: 'opacity 700ms ease' }}>
          {STARS.map((s, idx) => (
            <motion.circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#FFE299"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.25, 0.85] }}
              transition={{ duration: 2.6 + (idx % 4) * 0.6, delay: s.d, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          {/* Swaying Fairy-Light Garland Curves */}
          <path
            d={`M${fairyPts[0][0]} ${fairyPts[0][1]} Q${fairyPts[1][0]} ${fairyPts[1][1]} ${fairyPts[2][0]} ${fairyPts[2][1]} Q${fairyPts[3][0]} ${fairyPts[3][1]} ${fairyPts[4][0]} ${fairyPts[4][1]}`}
            fill="none"
            stroke="#FFE299"
            strokeWidth="0.9"
            opacity="0.5"
          />
          {[32, 74, 118, 162, 206, 250, 294, 338, 382, 426, 470].map((x, idx) => {
            const t = x < 260 ? x / 260 : (x - 260) / 260;
            const y = 12 + Math.sin(t * Math.PI) * 26;
            return (
              <g key={x}>
                <circle cx={x} cy={y} r="7" fill="#FFE299" opacity="0.2" />
                <motion.circle
                  cx={x}
                  cy={y}
                  r="2.4"
                  fill="#FFF7D6"
                  animate={{ opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 1.8 + (idx % 3) * 0.5, delay: idx * 0.14, repeat: Infinity }}
                />
              </g>
            );
          })}
          {/* Floating warm paper lanterns */}
          {[
            { x: 64, y: 256, d: 0 },
            { x: 454, y: 242, d: 1.2 },
            { x: 112, y: 318, d: 2.1 },
          ].map((l, idx) => (
            <motion.g
              key={idx}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6 + idx, delay: l.d, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx={l.x} cy={l.y} r="15" fill="#FFE299" opacity="0.16" />
              <rect x={l.x - 5} y={l.y - 7} width="10" height="14" rx="4" fill="#FFE299" opacity="0.88" />
              <rect x={l.x - 2.5} y={l.y - 3} width="5" height="6" rx="2" fill="#FFFBF0" />
            </motion.g>
          ))}
        </g>

        {/* LAYERED JAIPUR PALACE SILHOUETTE (Bottom Horizon) */}
        <g opacity={isNight ? 0.92 : 0.36} style={{ transition: 'opacity 700ms ease' }}>
          {/* Distant rampart & domes */}
          <path
            d="M0 725 H46 V688 Q62 666 78 688 V725 H132 V676 Q146 662 160 676 V725 H214 V662 Q236 638 260 618 Q284 638 306 662 V725 H360 V676 Q374 662 388 676 V725 H442 V688 Q458 666 474 688 V725 H520 V820 H0 Z"
            fill={isNight ? '#2B070B' : '#4B1018'}
          />
          {/* Palace spire kalash finials */}
          <line x1="62" y1="670" x2="62" y2="656" stroke="#FFE299" strokeWidth="1.5" />
          <line x1="260" y1="618" x2="260" y2="598" stroke="#FFE299" strokeWidth="1.8" />
          <circle cx="260" cy="596" r="2.6" fill="#FFE299" />
          <line x1="458" y1="670" x2="458" y2="656" stroke="#FFE299" strokeWidth="1.5" />
          {/* Warm glowing arched jharokha windows */}
          {[56, 140, 232, 254, 276, 368, 452].map((wx) => (
            <path
              key={wx}
              d={`M${wx} 722 V704 Q${wx + 6} 695 ${wx + 12} 704 V722 Z`}
              fill={isNight ? '#FFE299' : '#FFF5DE'}
              opacity={isNight ? 0.62 : 0.35}
            />
          ))}
        </g>

        {/* Subtle Palace Ground Horizon Line */}
        <line x1="0" y1="726" x2="520" y2="726" stroke="#FFE299" strokeWidth="0.9" opacity="0.28" />
      </svg>
    </div>
  );
}

/**
 * Brass Purna-Kumbha Kalash framed by a rotating golden lotus sunburst.
 */
export function KalashEmblem({ className = 'h-24 w-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      {/* Rotating halo mandala */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '60px', originY: '60px' }}
        opacity="0.45"
      >
        <circle cx="60" cy="60" r="52" stroke="#FFE299" strokeWidth="0.8" strokeDasharray="2 4" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M60 10 Q66 24 60 34 Q54 24 60 10 Z"
            stroke="#FFE299"
            strokeWidth="0.85"
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
      </motion.g>

      {/* Gold mango-leaf crown */}
      <path d="M60 44 Q42 36 32 48 Q46 50 56 48 Z" fill="#C59B38" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M60 44 Q78 36 88 48 Q74 50 64 48 Z" fill="#C59B38" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M60 42 Q50 28 43 33 Q52 44 58 46 Z" fill="#E6CA7E" />
      <path d="M60 42 Q70 28 77 33 Q68 44 62 46 Z" fill="#E6CA7E" />

      {/* Sacred coconut */}
      <ellipse cx="60" cy="39" rx="10" ry="12" fill="#9E2D20" stroke="#FFE299" strokeWidth="1" />
      <circle cx="60" cy="33" r="2.2" fill="#FFE299" />

      {/* Brass Kalash pot */}
      <path
        d="M44 48 H76 Q74 54 78 60 Q88 76 74 92 H46 Q32 76 42 60 Q46 54 44 48 Z"
        fill="#D99B2E"
        stroke="#FFE299"
        strokeWidth="1.2"
      />
      <path d="M40 62 Q60 68 80 62" stroke="#4B1018" strokeWidth="1.2" opacity="0.55" />
      <path d="M39 74 Q60 80 81 74" stroke="#FFF5DE" strokeWidth="1.1" opacity="0.6" />
      {/* Sacred swastika-inspired lotus diamond mark */}
      <path d="M60 66 L66 72 L60 78 L54 72 Z" fill="#9E2D20" stroke="#FFE299" strokeWidth="0.9" />
      <circle cx="60" cy="72" r="1.6" fill="#FFE299" />
      {/* Kalash rim & stand */}
      <rect x="42" y="45" width="36" height="4.5" rx="2" fill="#FFE299" />
      <rect x="44" y="92" width="32" height="5" rx="2" fill="#C59B38" stroke="#FFE299" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * Interactive Brass Diya with warm flickering flame.
 */
export function SacredDiya({ lit = false, className = 'h-16 w-24' }) {
  return (
    <svg viewBox="0 0 110 74" className={className} fill="none" aria-hidden="true">
      {/* Radiant halo when lit */}
      <circle
        cx="55"
        cy="30"
        r={lit ? '30' : '0'}
        fill="#FFE299"
        opacity={lit ? 0.24 : 0}
        style={{ transition: 'r 450ms ease, opacity 450ms ease' }}
      />
      {/* Flickering flame */}
      <g
        style={{
          opacity: lit ? 1 : 0.25,
          transformOrigin: '55px 40px',
          transition: 'opacity 350ms ease',
        }}
        className={lit ? 'diya-flame' : ''}
      >
        <path
          d="M55 10 Q66 26 60 39 Q55 44 50 39 Q44 26 55 10 Z"
          fill="#F29F18"
        />
        <path
          d="M55 19 Q61 28 58 37 Q55 40 52 37 Q49 28 55 19 Z"
          fill="#FFF7D6"
        />
      </g>
      {/* Brass bowl */}
      <path
        d="M18 46 Q24 64 55 66 Q86 64 92 46 Q74 52 55 52 Q36 52 18 46 Z"
        fill="#D49A2E"
        stroke="#FFE299"
        strokeWidth="1.2"
      />
      <ellipse cx="55" cy="46" rx="37" ry="6" fill="#6E1A16" stroke="#FFE299" strokeWidth="1" />
      <ellipse cx="55" cy="46" rx="26" ry="3.4" fill="#9E2D20" />
      <rect x="44" y="65" width="22" height="4" rx="2" fill="#C59B38" />
    </svg>
  );
}

/**
 * Delicate Gold Filigree Butterfly that rides along the scroll-drawn timeline thread.
 */
export function GoldenButterfly({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 40 34" className={className} fill="none" aria-hidden="true">
      <motion.g
        animate={{ scaleX: [1, 0.48, 1] }}
        transition={{ duration: 0.72, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '20px', originY: '17px' }}
      >
        <path
          d="M20 16 C12 4, 2 4, 4 16 C5 22, 13 21, 20 17 Z"
          fill="#FFE299"
          stroke="#4B1018"
          strokeWidth="0.9"
        />
        <path
          d="M20 18 C13 20, 7 25, 10 30 C13 33, 18 28, 20 20 Z"
          fill="#F29F18"
          stroke="#4B1018"
          strokeWidth="0.8"
        />
        <path
          d="M20 16 C28 4, 38 4, 36 16 C35 22, 27 21, 20 17 Z"
          fill="#FFE299"
          stroke="#4B1018"
          strokeWidth="0.9"
        />
        <path
          d="M20 18 C27 20, 33 25, 30 30 C27 33, 22 28, 20 20 Z"
          fill="#F29F18"
          stroke="#4B1018"
          strokeWidth="0.8"
        />
      </motion.g>
      <line x1="20" y1="10" x2="20" y2="25" stroke="#4B1018" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 10 Q16 5 14 4" stroke="#FFE299" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M21 10 Q24 5 26 4" stroke="#FFE299" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Custom Heritage Isometric Banquet Pavilion Artwork — Central Park Banquet, Faridabad.
 * Strictly Wine, Terracotta, Antique Cream & Butter Gold with fairy-light festoons & fountain.
 */
export function CentralParkPavilion({ className = 'w-full max-w-[380px]' }) {
  const u = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 380 218" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}glow`} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#FFE299" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#C84B2A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4B1018" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5DE" />
          <stop offset="100%" stopColor="#E9C98E" />
        </linearGradient>
      </defs>

      {/* Soft starlit halo behind pavilion */}
      <ellipse cx="190" cy="134" rx="170" ry="80" fill={`url(#${u}glow)`} />

      {/* Tiny twilight stars */}
      {[
        [34, 34],
        [72, 18],
        [128, 28],
        [258, 22],
        [308, 36],
        [348, 24],
        [52, 62],
        [326, 68],
      ].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={i % 2 === 0 ? 1.5 : 1.1}
          fill="#FFE299"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.2 + i * 0.35, repeat: Infinity }}
        />
      ))}

      {/* Courtyard plinth */}
      <path d="M22 174 L190 210 L358 174 L190 144 Z" fill="#5B1416" stroke="#FFE299" strokeWidth="1" opacity="0.95" />
      {/* Royal crimson welcome carpet */}
      <path d="M168 152 L212 152 L226 202 L154 202 Z" fill="#9E2D20" stroke="#FFE299" strokeWidth="0.7" />
      {/* Courtyard lotus fountain */}
      <ellipse cx="190" cy="176" rx="22" ry="8" fill="#4B1018" stroke="#FFE299" strokeWidth="1" />
      <ellipse cx="190" cy="175" rx="15" ry="4.5" fill="#FFE299" opacity="0.45" />
      <motion.path
        d="M190 174 Q186 164 182 169 M190 174 Q194 164 198 169 M190 174 V162"
        stroke="#FFF5DE"
        strokeWidth="1"
        strokeLinecap="round"
        animate={{ opacity: [0.45, 0.95, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />

      {/* Side wing left */}
      <rect x="64" y="108" width="66" height="50" fill="#B53C23" stroke="#FFE299" strokeWidth="1" />
      <path d="M76 158 V130 Q84 121 92 130 V158 Z" fill="#4B1018" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M102 158 V130 Q110 121 118 130 V158 Z" fill="#4B1018" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M78 158 V132 Q84 126 90 132 V158 Z" fill="#FFE299" opacity="0.55" />
      <path d="M104 158 V132 Q110 126 116 132 V158 Z" fill="#FFE299" opacity="0.55" />
      {/* Left chhatri dome */}
      <path d="M78 108 Q97 74 116 108 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1" />
      <line x1="97" y1="84" x2="97" y2="70" stroke="#FFE299" strokeWidth="1.4" />
      <circle cx="97" cy="69" r="2.2" fill="#FFE299" />

      {/* Side wing right */}
      <rect x="250" y="108" width="66" height="50" fill="#B53C23" stroke="#FFE299" strokeWidth="1" />
      <path d="M262 158 V130 Q270 121 278 130 V158 Z" fill="#4B1018" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M288 158 V130 Q296 121 304 130 V158 Z" fill="#4B1018" stroke="#FFE299" strokeWidth="0.8" />
      <path d="M264 158 V132 Q270 126 276 132 V158 Z" fill="#FFE299" opacity="0.55" />
      <path d="M290 158 V132 Q296 126 302 132 V158 Z" fill="#FFE299" opacity="0.55" />
      {/* Right chhatri dome */}
      <path d="M264 108 Q283 74 302 108 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1" />
      <line x1="283" y1="84" x2="283" y2="70" stroke="#FFE299" strokeWidth="1.4" />
      <circle cx="283" cy="69" r="2.2" fill="#FFE299" />

      {/* Grand Central Pavilion Hall */}
      <rect x="128" y="88" width="124" height="72" fill={`url(#${u}wall)`} stroke="#C59B38" strokeWidth="1.2" />
      {/* Ornate parapet roof */}
      <rect x="122" y="82" width="136" height="8" rx="2" fill="#9E2D20" stroke="#FFE299" strokeWidth="1" />
      {/* Central grand dome */}
      <path d="M150 82 Q156 42 190 34 Q224 42 230 82 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.3" />
      <path d="M168 82 Q173 50 190 42 Q207 50 212 82 Z" fill="#9E2D20" stroke="#FFE299" strokeWidth="0.8" opacity="0.7" />
      <line x1="190" y1="34" x2="190" y2="18" stroke="#FFE299" strokeWidth="1.8" />
      <circle cx="190" cy="17" r="3" fill="#FFE299" />

      {/* Central Grand Archway */}
      <path d="M164 160 V116 Q172 102 190 98 Q208 102 216 116 V160 Z" fill="#4B1018" stroke="#9E2D20" strokeWidth="1.8" />
      <path d="M170 160 V120 Q176 108 190 104 Q204 108 210 120 V160 Z" fill="#FFE299" opacity="0.72" />
      {/* Flanking niche arches */}
      <path d="M138 152 V126 Q145 118 152 126 V152 Z" fill="#9E2D20" />
      <path d="M228 152 V126 Q235 118 242 126 V152 Z" fill="#9E2D20" />

      {/* Fairy-light festoon draping from main dome to side chhatris */}
      <path d="M97 84 Q142 104 188 78" stroke="#FFE299" strokeWidth="0.85" opacity="0.85" />
      <path d="M192 78 Q238 104 283 84" stroke="#FFE299" strokeWidth="0.85" opacity="0.85" />
      {[112, 128, 144, 160, 174, 206, 220, 236, 252, 268].map((bx, i) => (
        <motion.circle
          key={bx}
          cx={bx}
          cy={88 + Math.sin(i * 0.6) * 5}
          r="2.1"
          fill="#FFF7D6"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.7 + (i % 3) * 0.4, delay: i * 0.12, repeat: Infinity }}
        />
      ))}

      {/* Glowing Gate Diyas on plinth corners */}
      {[56, 134, 246, 324].map((dx, i) => (
        <g key={dx}>
          <circle cx={dx} cy={170 - (i === 1 || i === 2 ? 12 : 0)} r="7" fill="#FFE299" opacity="0.22" />
          <circle cx={dx} cy={170 - (i === 1 || i === 2 ? 12 : 0)} r="2.6" fill="#FFF7D6" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Miniature Time-of-Day & Ritual Badges for Timeline Cards.
 */
export function EventMiniScene({ kind = 'baraat', className = 'h-12 w-12' }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full border border-[#FFE299]/80 bg-[#4B1018]/85 shadow-inner ${className}`}>
      {kind === 'baraat' && (
        <svg viewBox="0 0 48 48" className="h-8 w-8 text-[#FFE299]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 34 L20 20 L34 20 L38 34" />
          <path d="M24 20 V11" />
          <path d="M12 11 Q24 4 36 11 Z" fill="#FFE299" fillOpacity="0.28" />
          <circle cx="15" cy="36" r="4" fill="#F29F18" stroke="#FFE299" />
          <circle cx="33" cy="36" r="4" fill="#F29F18" stroke="#FFE299" />
        </svg>
      )}
      {kind === 'varmala' && (
        <svg viewBox="0 0 48 48" className="h-8 w-8 text-[#FFE299]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M8 40 V20 Q24 6 40 20 V40" opacity="0.7" />
          <circle cx="20" cy="25" r="7" stroke="#FFE299" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="28" cy="25" r="7" stroke="#F29F18" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="24" cy="14" r="2" fill="#FFF5DE" />
        </svg>
      )}
      {kind === 'pheras' && (
        <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
          <path d="M24 10 Q32 20 28 29 Q24 33 20 29 Q16 20 24 10 Z" fill="#F29F18" />
          <path d="M24 17 Q28 23 26 28 Q24 30 22 28 Q20 23 24 17 Z" fill="#FFF7D6" />
          <path d="M12 31 H36 L33 38 H15 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.2" />
          <circle cx="24" cy="7" r="1.4" fill="#FFE299" />
          <circle cx="15" cy="15" r="1.1" fill="#FFE299" />
          <circle cx="33" cy="15" r="1.1" fill="#FFE299" />
        </svg>
      )}
    </div>
  );
}

/**
 * Bespoke full-scene Heirloom Deck Card Illustrations (replaces placeholder photos
 * with finished royal heritage vector craft strictly locked to our Maharaja Patrika palette).
 */
export function HeirloomCardArt({ kind = 'bride' }) {
  if (kind === 'bride') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#C59B38] bg-gradient-to-b from-[#4B1018] via-[#6E1B1B] to-[#9E2D20] shadow-inner">
        <svg viewBox="0 0 280 156" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          {/* Soft rotating golden halo */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '140px', originY: '82px' }}
            opacity="0.22"
          >
            <circle cx="140" cy="82" r="58" stroke="#FFE299" strokeWidth="0.9" strokeDasharray="2 5" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d="M140 20 Q146 38 140 50 Q134 38 140 20 Z"
                stroke="#FFE299"
                strokeWidth="0.9"
                transform={`rotate(${i * 30} 140 82)`}
              />
            ))}
          </motion.g>
          {/* Scalloped inner Jaipur arch */}
          <path d="M56 156 V66 Q140 12 224 66 V156" fill="none" stroke="#FFE299" strokeWidth="1.2" opacity="0.55" />
          {/* Hanging bridal Jhumka earrings left & right */}
          {[88, 192].map((jx) => (
            <g key={jx} transform={`translate(${jx}, 58)`}>
              <line x1="0" y1="-26" x2="0" y2="-4" stroke="#FFE299" strokeWidth="0.9" opacity="0.85" />
              <circle cx="0" cy="-2" r="4.5" fill="#FFE299" stroke="#4B1018" strokeWidth="0.8" />
              <circle cx="0" cy="-2" r="1.8" fill="#9E2D20" />
              <path d="M-8 10 Q0 -2 8 10 Z" fill="#F2D178" stroke="#FFE299" strokeWidth="0.8" />
              {[-6, -2, 2, 6].map((px) => (
                <circle key={px} cx={px} cy="12.5" r="1.3" fill="#FFFBF0" />
              ))}
            </g>
          ))}
          {/* Center Royal Blooming Lotus */}
          <g transform="translate(140, 96)">
            <path d="M0 -42 C12 -22, 12 -4, 0 8 C-12 -4, -12 -22, 0 -42 Z" fill="#FFF5DE" stroke="#FFE299" strokeWidth="1.2" />
            <path d="M0 8 C-26 2, -32 -18, -24 -32 C-10 -22, -4 -8, 0 8 Z" fill="#F29F18" stroke="#FFE299" strokeWidth="1" />
            <path d="M0 8 C26 2, 32 -18, 24 -32 C10 -22, 4 -8, 0 8 Z" fill="#F29F18" stroke="#FFE299" strokeWidth="1" />
            <path d="M0 8 C-34 8, -48 -8, -44 -20 C-26 -14, -12 -2, 0 8 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="0.9" />
            <path d="M0 8 C34 8, 48 -8, 44 -20 C26 -14, 12 -2, 0 8 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="0.9" />
            <ellipse cx="0" cy="14" rx="46" ry="5" fill="#FFE299" opacity="0.28" />
          </g>
          {/* Delicate floating sparkle stars */}
          {[[54, 42], [226, 42], [140, 26], [68, 124], [212, 124]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i === 2 ? 2.2 : 1.5} fill="#FFE299" opacity="0.9" />
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'groom') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#FFE299]/80 bg-gradient-to-b from-[#FFF7E6] via-[#F6E4BE] to-[#E6C584] shadow-inner">
        <svg viewBox="0 0 280 156" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          {/* Carved subtle arch frame */}
          <path d="M52 156 V66 Q140 12 228 66 V156" fill="none" stroke="#9E2D20" strokeWidth="1.2" opacity="0.35" />
          {/* Soft golden sunburst glow behind ivory pagdi */}
          <circle cx="140" cy="78" r="52" fill="#FFFBF0" opacity="0.72" />
          {/* Iconic Ivory-Velvet Punjabi Groom Pagdi (matching user's reference photo!) */}
          <g transform="translate(136, 94) scale(1.75)">
            {/* Pleated fan crest */}
            <path d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6 C16 -10, 4 -12, -12 -14 Z" fill="#F4E7CA" stroke="#C59B38" strokeWidth="1" />
            <path d="M2 -13 L-9 -23 M3 -13 L-2 -31 M4 -13 L8 -32 M5 -13 L17 -28 M6 -12 L24 -20" stroke="#CBB183" strokeWidth="1" strokeLinecap="round" />
            <path d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6" fill="none" stroke="#7A131A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6" fill="none" stroke="#FFE299" strokeWidth="1.2" strokeDasharray="1.5 2" strokeLinecap="round" />
            {/* White tri-plume kalgi feather */}
            <path d="M1 -15 C-5 -25, -9 -32, -13 -35 C-7 -33, -1 -28, 3 -18 Z" fill="#FFFFFF" stroke="#D4C2A1" strokeWidth="0.4" />
            <path d="M2 -15 C2 -28, 3 -39, 7 -45 C7 -36, 6 -26, 4 -16 Z" fill="#FFFFFF" stroke="#D4C2A1" strokeWidth="0.4" />
            <path d="M4 -15 C8 -25, 13 -31, 18 -34 C13 -28, 9 -22, 6 -15 Z" fill="#FFFDF7" stroke="#D4C2A1" strokeWidth="0.4" />
            {/* Under-wrap & crown */}
            <path d="M-2 2 L20 -13 C23 -5, 23 2, 20 7 C12 9, 4 7, -2 2 Z" fill="#E9D8B4" stroke="#B89448" strokeWidth="0.8" />
            <path d="M-22 2 C-24 -6, -22 -14, -14 -16 C-6 -17, 2 -14, 7 -9 L-16 8 C-20 6, -22 4, -22 2 Z" fill="#F2E4C6" stroke="#B89448" strokeWidth="0.8" />
            {/* Diagonal velvet band with ruby & gold trim */}
            <path d="M-22 3 C-12 2, 2 -7, 13 -16 L18 -11 C10 1, -2 9, -15 9 C-19 9, -22 7, -22 3 Z" fill="#FAF2DF" stroke="#B89448" strokeWidth="0.8" />
            <path d="M-21 5 C-11 3, 2 -5, 14 -14" fill="none" stroke="#7A131A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-21 4 C-11 2, 2 -6, 13 -15" fill="none" stroke="#FFE299" strokeWidth="1.2" strokeDasharray="1.4 1.8" strokeLinecap="round" />
            {/* Teardrop ruby Sarpech */}
            <g transform="translate(0, -4)">
              <path d="M0 -8 C4.5 -5, 6 0, 4.5 5 C3 8.5, 0 10.5, 0 10.5 C0 10.5, -3 8.5, -4.5 5 C-6 0, -4.5 -5, 0 -8 Z" fill="#FFE299" stroke="#6E4E16" strokeWidth="0.65" />
              <path d="M0 -1.4 C1.8 0.2, 2 2.6, 0 4.6 C-2 2.6, -1.8 0.2, 0 -1.4 Z" fill="#9E1420" />
              <circle cx="0" cy="12.5" r="1.2" fill="#9E1420" stroke="#FFE299" strokeWidth="0.35" />
            </g>
          </g>
          {/* Decorative musical notes & dhol sparks */}
          <text x="48" y="64" fill="#9E2D20" fontSize="16" opacity="0.65">♪</text>
          <text x="220" y="60" fill="#9E2D20" fontSize="14" opacity="0.65">♫</text>
          {/* Pedestal divider */}
          <line x1="78" y1="126" x2="202" y2="126" stroke="#9E2D20" strokeWidth="1" opacity="0.45" />
          <circle cx="140" cy="126" r="2.8" fill="#9E2D20" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#FFE299]/80 bg-gradient-to-b from-[#2B070B] via-[#4B1018] to-[#8C261B] shadow-inner">
      <svg viewBox="0 0 280 156" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        {/* Twinkling crescent moon & stars */}
        <path d="M222 22 A12 12 0 1 0 232 42 A9.5 9.5 0 1 1 222 22 Z" fill="#FFF5DE" opacity="0.92" />
        {[[38, 28], [76, 18], [128, 24], [176, 18], [248, 52], [44, 62]].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 1.5 : 1.1} fill="#FFE299" opacity="0.85" />
        ))}
        {/* Palace Mandap Arch + Sacred Havan Flame */}
        <path d="M62 156 V66 Q140 16 218 66 V156 Z" fill="#9E2D20" stroke="#FFE299" strokeWidth="1.6" />
        <path d="M78 156 V72 Q140 30 202 72 V156 Z" fill="#3B0910" stroke="#FFE299" strokeWidth="1" />
        {/* Fairy light festoon inside arch */}
        <path d="M78 72 Q140 94 202 72" fill="none" stroke="#FFE299" strokeWidth="0.9" opacity="0.8" />
        {[98, 118, 140, 162, 182].map((bx, i) => (
          <circle key={bx} cx={bx} cy={78 + (i === 2 ? 5 : i === 1 || i === 3 ? 3 : 0)} r="2.2" fill="#FFF7D6" />
        ))}
        {/* Sacred glowing Havan Kund + flame */}
        <ellipse cx="140" cy="134" rx="34" ry="8" fill="#C84B2A" stroke="#FFE299" strokeWidth="1" />
        <motion.path
          d="M140 92 Q154 112 148 128 Q140 134 132 128 Q126 112 140 92 Z"
          fill="#F29F18"
          animate={{ scaleY: [1, 1.14, 0.96, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          style={{ originX: '140px', originY: '130px' }}
        />
        <path d="M140 104 Q147 115 144 127 Q140 130 136 127 Q133 115 140 104 Z" fill="#FFF7D6" />
        {/* Flanking glowing diyas */}
        {[42, 238].map((dx) => (
          <g key={dx}>
            <circle cx={dx} cy="132" r="9" fill="#FFE299" opacity="0.24" />
            <ellipse cx={dx} cy="136" rx="8" ry="3.2" fill="#D49A2E" stroke="#FFE299" strokeWidth="0.7" />
            <circle cx={dx} cy="131" r="2.4" fill="#FFF7D6" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Heirloom Deck Card Crest Illustrations.
 */
export function DeckCrest({ kind = 'bride', color = '#9B2D16' }) {
  if (kind === 'bride') {
    return (
      <svg viewBox="0 0 64 40" className="h-9 w-14" fill="none" style={{ color }} aria-hidden="true">
        <path d="M32 6 Q39 18 32 30 Q25 18 32 6 Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
        <path d="M32 30 Q18 24 14 12 Q26 16 32 30 Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M32 30 Q46 24 50 12 Q38 16 32 30 Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10 34 Q32 28 54 34" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      </svg>
    );
  }
  if (kind === 'groom') {
    return (
      <svg viewBox="0 0 64 40" className="h-9 w-14" fill="none" style={{ color }} aria-hidden="true">
        <rect x="14" y="13" width="36" height="18" rx="6" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 13 L32 31 L42 13 M14 22 H50" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
        <circle cx="14" cy="22" r="3" fill="currentColor" />
        <circle cx="50" cy="22" r="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" className="h-9 w-14" fill="none" style={{ color }} aria-hidden="true">
      <path d="M10 36 V18 Q20 6 32 4 Q44 6 54 18 V36" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M18 36 V22 Q32 10 46 22 V36" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      <circle cx="32" cy="18" r="3" fill="currentColor" />
    </svg>
  );
}
