import { motion } from 'framer-motion';

/**
 * Whisper-thin Jaipur Jharokha / Phulkari heirloom crest.
 * Restrained 1px brass/terracotta linework — looks hand-drawn by a stationery designer.
 */
export function PatrikaCrest({ className = 'h-12 w-28', color = 'currentColor' }) {
  return (
    <motion.svg
      viewBox="0 0 140 52"
      className={className}
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left Phulkari diamond motif */}
      <line x1="6" y1="26" x2="36" y2="26" stroke={color} strokeWidth="0.7" opacity="0.6" />
      <path d="M40 26 L46 20 L52 26 L46 32 Z" stroke={color} strokeWidth="0.8" />
      <circle cx="46" cy="26" r="1.4" fill={color} />

      {/* Center minimalist Kalash / Lotus diamond */}
      <path
        d="M70 8 C75 16, 78 21, 70 28 C62 21, 65 16, 70 8 Z"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M70 28 C78 24, 83 28, 70 40 C57 28, 62 24, 70 28 Z"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.8"
      />
      <circle cx="70" cy="45" r="1.5" fill={color} />
      <circle cx="70" cy="4" r="1.2" fill={color} opacity="0.7" />

      {/* Right Phulkari diamond motif */}
      <path d="M88 26 L94 20 L100 26 L94 32 Z" stroke={color} strokeWidth="0.8" />
      <circle cx="94" cy="26" r="1.4" fill={color} />
      <line x1="104" y1="26" x2="134" y2="26" stroke={color} strokeWidth="0.7" opacity="0.6" />
    </motion.svg>
  );
}

/**
 * Delicate horizontal Phulkari × Bandhani hairline divider.
 * Animates open smoothly from center on scroll.
 */
export function HeritageRule({ className = '', tone = 'brass' }) {
  const stroke = tone === 'light' ? '#D4B883' : '#B5945B';
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.6 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[120px]" style={{ backgroundColor: stroke, opacity: 0.45 }} />
      <svg viewBox="0 0 28 14" className="h-3.5 w-7 shrink-0" fill="none">
        <path d="M14 1 L20 7 L14 13 L8 7 Z" stroke={stroke} strokeWidth="0.9" />
        <circle cx="14" cy="7" r="1.6" fill={stroke} />
        <circle cx="3" cy="7" r="1" fill={stroke} opacity="0.7" />
        <circle cx="25" cy="7" r="1" fill={stroke} opacity="0.7" />
      </svg>
      <span className="h-px flex-1 max-w-[120px]" style={{ backgroundColor: stroke, opacity: 0.45 }} />
    </motion.div>
  );
}

/**
 * Subtle Jharokha corner bracket (whisper-thin 1px brass framing for photos).
 */
export function JharokhaFrame({ children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute -left-2 -top-2 z-10 h-5 w-5 border-l border-t border-brass/70" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-2 -top-2 z-10 h-5 w-5 border-r border-t border-brass/70" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-5 w-5 border-b border-l border-brass/70" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-2 -right-2 z-10 h-5 w-5 border-b border-r border-brass/70" aria-hidden="true" />
      {children}
    </div>
  );
}
