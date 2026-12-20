import { motion } from 'framer-motion';

/**
 * Animated Jaipur Mandana / Bandhani Lotus Mandala.
 * Bright festive marigold, rani pink, and kundan gold.
 */
export function AlponaMandala({ className = 'h-64 w-64', opacity = 0.22, duration = 90 }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={`alpona-spin pointer-events-none select-none ${className}`}
      style={{ opacity, '--spin-dur': `${duration}s` }}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke="#E09118" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="102" stroke="#C8325D" strokeWidth="1.1" />

      {Array.from({ length: 16 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 22.5} 120 120)`}>
          <path
            d="M120 18 C128 30, 129 42, 120 50 C111 42, 112 30, 120 18 Z"
            fill="#C8325D"
            fillOpacity="0.1"
            stroke="#C8325D"
            strokeWidth="0.9"
          />
          <circle cx="120" cy="11" r="2" fill="#E09118" />
        </g>
      ))}

      <circle cx="120" cy="120" r="70" stroke="#E09118" strokeWidth="1" strokeDasharray="2 3" />

      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45} 120 120)`}>
          <path
            d="M120 52 C132 68, 132 86, 120 96 C108 86, 108 68, 120 52 Z"
            fill="#F6C860"
            fillOpacity="0.28"
            stroke="#B88B2E"
            strokeWidth="1.1"
          />
          <circle cx="120" cy="76" r="2.2" fill="#2B6E5E" />
        </g>
      ))}

      <circle cx="120" cy="120" r="24" stroke="#C8325D" strokeWidth="1.1" fill="#FFF9F2" fillOpacity="0.5" />
      <circle cx="120" cy="120" r="16" stroke="#E09118" strokeWidth="0.9" strokeDasharray="2 2" />
      <circle cx="120" cy="120" r="5" fill="#C8325D" />
    </svg>
  );
}

/**
 * Bandhani / Jharokha filigree corner ornament.
 */
export function AlponaCorner({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={`pointer-events-none select-none ${className}`} fill="none" aria-hidden="true">
      <path d="M4 60 V22 Q4 4 22 4 H60" stroke="#E09118" strokeWidth="1.1" />
      <path d="M10 60 V26 Q10 10 26 10 H60" stroke="#C8325D" strokeWidth="0.7" opacity="0.65" />
      <path d="M18 18 Q26 15 30 6 Q34 15 42 18 Q34 21 30 30 Q26 21 18 18 Z" fill="#E09118" opacity="0.45" />
      <circle cx="18" cy="18" r="2" fill="#C8325D" />
      <circle cx="48" cy="10" r="1.5" fill="#2B6E5E" />
      <circle cx="10" cy="48" r="1.5" fill="#2B6E5E" />
    </svg>
  );
}

/**
 * Mangal Kalash & Marigold Lotus emblem (universal Hindu auspicious symbol).
 */
export function ToporMukutEmblem({ className = 'h-14 w-40' }) {
  return (
    <motion.svg
      viewBox="0 0 220 72"
      className={className}
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left marigold & lotus flourish */}
      <path d="M18 36 H76" stroke="#E09118" strokeWidth="1" opacity="0.7" />
      <circle cx="32" cy="36" r="3" fill="#E09118" />
      <path d="M52 36 Q60 24 68 36 Q60 48 52 36 Z" fill="#C8325D" fillOpacity="0.16" stroke="#C8325D" strokeWidth="1" />
      <circle cx="60" cy="36" r="2" fill="#C8325D" />

      {/* Center Mangal Kalash */}
      <g transform="translate(88, 6)">
        {/* Mango leaves */}
        <path d="M22 22 Q10 10 12 4 Q20 12 22 22 Z" fill="#2B6E5E" fillOpacity="0.82" />
        <path d="M22 22 Q34 10 32 4 Q24 12 22 22 Z" fill="#2B6E5E" fillOpacity="0.82" />
        <path d="M22 20 Q16 6 22 2 Q28 6 22 20 Z" fill="#2B6E5E" />
        {/* Coconut */}
        <ellipse cx="22" cy="18" rx="7" ry="6" fill="#B86E08" stroke="#7B5816" strokeWidth="0.9" />
        {/* Brass Kalash pot */}
        <path
          d="M14 24 H30 L34 38 Q34 52 22 52 Q10 52 10 38 Z"
          fill="#F6C860"
          stroke="#B88B2E"
          strokeWidth="1.3"
        />
        <path d="M12 31 Q22 35 32 31" stroke="#C8325D" strokeWidth="1.5" />
        {/* Sacred Tilak / Bindu */}
        <circle cx="22" cy="40" r="2.6" fill="#C8325D" />
        {/* Base */}
        <path d="M14 54 H30" stroke="#B88B2E" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Right marigold & lotus flourish */}
      <path d="M144 36 H202" stroke="#E09118" strokeWidth="1" opacity="0.7" />
      <circle cx="188" cy="36" r="3" fill="#E09118" />
      <path d="M152 36 Q160 24 168 36 Q160 48 152 36 Z" fill="#C8325D" fillOpacity="0.16" stroke="#C8325D" strokeWidth="1" />
      <circle cx="160" cy="36" r="2" fill="#C8325D" />
    </motion.svg>
  );
}

/**
 * Jaipur Jharokha Arch + Festive Marigold Garland Frame (replaces BengaliCoupleWatermark).
 */
export function BengaliCoupleWatermark({ className = 'w-full max-w-[340px]' }) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <svg viewBox="0 0 320 380" className="h-auto w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="jharokhaBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF5E6" />
            <stop offset="55%" stopColor="#FCE7EC" />
            <stop offset="100%" stopColor="#F7ECDC" />
          </linearGradient>
          <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0D78B" />
            <stop offset="50%" stopColor="#C8325D" />
            <stop offset="100%" stopColor="#E09118" />
          </linearGradient>
        </defs>

        {/* Outer scalloped Jaipur Jharokha arch */}
        <path
          d="M28 364 V156 Q28 110 74 96 Q104 86 122 54 Q146 28 160 18 Q174 28 198 54 Q216 86 246 96 Q292 110 292 156 V364 Z"
          fill="url(#jharokhaBg)"
          stroke="url(#archGold)"
          strokeWidth="2.4"
        />
        <path
          d="M42 356 V162 Q42 122 82 108 Q112 98 128 68 Q148 44 160 34 Q172 44 192 68 Q208 98 238 108 Q278 122 278 162 V356 Z"
          stroke="#E09118"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />

        {/* Delicate marigold toran garland inside arch */}
        <path d="M58 134 Q108 170 160 140 Q212 170 262 134" stroke="#2B6E5E" strokeWidth="1.8" opacity="0.65" />
        {[66, 86, 108, 132, 160, 188, 212, 234, 254].map((x, idx) => {
          const y = [139, 152, 158, 152, 141, 152, 158, 152, 139][idx];
          return (
            <g key={x}>
              <circle cx={x} cy={y} r="6.5" fill={idx % 2 === 0 ? '#E09118' : '#F6C860'} />
              <circle cx={x} cy={y} r="2.2" fill="#C8325D" />
            </g>
          );
        })}

        {/* Sunburst halo */}
        <circle cx="160" cy="222" r="68" fill="#F6C860" fillOpacity="0.18" />
        <circle cx="160" cy="222" r="54" stroke="#E09118" strokeWidth="1" strokeDasharray="2 4" opacity="0.7" />

        {/* Stylized festive couple monogram & lotus inside arch */}
        <text
          x="160"
          y="224"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="58"
          fill="#C8325D"
        >
          P &amp; A
        </text>
        <text
          x="160"
          y="258"
          textAnchor="middle"
          fontFamily="'Noto Serif Devanagari', serif"
          fontSize="15"
          fontWeight="600"
          fill="#7B5816"
        >
          ॥ शुभ विवाह ॥
        </text>
        <text
          x="160"
          y="282"
          textAnchor="middle"
          fontFamily="'Manrope', sans-serif"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="3"
          fill="#8E1F40"
        >
          11 · 02 · 2027
        </text>

        {/* Decorative bottom lotus pedestal */}
        <g transform="translate(160, 318)">
          <path d="M-28 0 Q0 -22 28 0 Q0 14 -28 0 Z" fill="#C8325D" fillOpacity="0.2" stroke="#C8325D" strokeWidth="1" />
          <path d="M-16 0 Q0 -28 16 0" fill="#E09118" fillOpacity="0.3" stroke="#E09118" strokeWidth="1" />
          <circle cx="0" cy="-4" r="3.5" fill="#C8325D" />
        </g>

        {/* Flanking brass diyas */}
        <g transform="translate(68, 336)">
          <path d="M0 10 Q14 22 28 10 Z" fill="#E09118" stroke="#7B5816" strokeWidth="0.9" />
          <path d="M14 2 Q18 6 14 10 Q10 6 14 2 Z" fill="#F6C860" stroke="#C8325D" strokeWidth="0.8" />
        </g>
        <g transform="translate(224, 336)">
          <path d="M0 10 Q14 22 28 10 Z" fill="#E09118" stroke="#7B5816" strokeWidth="0.9" />
          <path d="M14 2 Q18 6 14 10 Q10 6 14 2 Z" fill="#F6C860" stroke="#C8325D" strokeWidth="0.8" />
        </g>

        {/* Base plinth */}
        <line x1="20" y1="364" x2="300" y2="364" stroke="#B88B2E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Festive Bell / Celebration chime icon (replaces ShankhaIcon).
 */
export function ShankhaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}
