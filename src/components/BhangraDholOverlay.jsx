import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playTempleBell } from './ShaadiMomentsInteractive';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';

/* Authentic 3-bar layered Punjabi Bhangra Dhol Groove (fallback until public/dhol.mp3 is added) */
let dholCtx;
function playBhangraDholGroove() {
  try {
    dholCtx = dholCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (dholCtx.state === 'suspended') dholCtx.resume().catch(() => {});
    const c = dholCtx;
    const now = c.currentTime;

    const dagga = (t, pitch = 138, vol = 0.42, dur = 0.24) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(pitch, t);
      o.frequency.exponentialRampToValueAtTime(44, t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    };

    const tilli = (t, freq = 340, vol = 0.24, dur = 0.11) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(115, t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    };

    const bufLen = Math.floor(c.sampleRate * 0.06);
    const buf = c.createBuffer(1, bufLen, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.22));
    const clap = (t, vol = 0.16) => {
      const src = c.createBufferSource();
      src.buffer = buf;
      const f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1750;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      src.connect(f);
      f.connect(g);
      g.connect(c.destination);
      src.start(t);
    };

    // 3 joyful bars of Punjabi Bhangra Chaal rhythm (~4.1s total)
    const bar = 1.36;
    [0, bar, bar * 2].forEach((offset) => {
      const b = now + offset;
      dagga(b + 0.0, 148, 0.44, 0.26);
      tilli(b + 0.0, 325, 0.18, 0.09);

      tilli(b + 0.22, 365, 0.24, 0.1);
      clap(b + 0.22, 0.14);

      dagga(b + 0.36, 134, 0.36, 0.22);

      dagga(b + 0.54, 152, 0.42, 0.24);
      tilli(b + 0.54, 345, 0.22, 0.1);
      clap(b + 0.68, 0.16);

      tilli(b + 0.84, 390, 0.26, 0.12);
      dagga(b + 0.98, 140, 0.38, 0.24);

      tilli(b + 1.15, 365, 0.28, 0.12);
      clap(b + 1.15, 0.18);
      dagga(b + 1.24, 162, 0.42, 0.22);
    });
  } catch {
    /* ignore audio restriction */
  }
}

/* Joyful Punjabi Parade Characters (distinct saffron/terracotta turla pagdis + Phulkari dupatta) */
function ParadeCharacter({ role = 'man1', delay = 0 }) {
  const isDholi = role === 'dholi';
  const isWoman = role === 'woman';
  const turbanColor = role === 'man1' ? '#C84B2A' : role === 'dholi' ? '#9E2D20' : '#F29F18';
  const kurtaColor = isWoman ? '#C84B2A' : role === 'man2' ? '#FFE299' : '#FFF5DE';

  return (
    <motion.div
      animate={{
        y: [0, -16, 0, -11, 0],
        rotate: [-4, 5, -4, 4, -4],
      }}
      transition={{ duration: 0.64, delay, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex flex-col items-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
    >
      {/* Trailing golden dust puff behind hopping feet */}
      <motion.span
        animate={{ scale: [0.4, 1.4], opacity: [0.65, 0], x: [-2, -16] }}
        transition={{ duration: 0.64, delay, repeat: Infinity }}
        className="pointer-events-none absolute bottom-1 -left-1 h-2.5 w-2.5 rounded-full bg-[#FFE299]"
      />

      <svg viewBox="0 0 64 84" className="h-[74px] w-[56px]" fill="none" aria-hidden="true">
        {isDholi ? (
          <>
            {/* Dholi arms playing slung drum */}
            <motion.path
              d="M22 36 L34 40"
              stroke="#E9B890"
              strokeWidth="4.6"
              strokeLinecap="round"
              animate={{ rotate: [-18, 12, -18] }}
              transition={{ duration: 0.32, repeat: Infinity }}
              style={{ originX: '22px', originY: '36px' }}
            />
            <motion.path
              d="M42 36 L36 42"
              stroke="#E9B890"
              strokeWidth="4.6"
              strokeLinecap="round"
              animate={{ rotate: [16, -14, 16] }}
              transition={{ duration: 0.32, repeat: Infinity }}
              style={{ originX: '42px', originY: '36px' }}
            />
          </>
        ) : (
          <>
            {/* Raised Bhangra arms! */}
            <motion.path
              d="M20 35 Q7 20 10 8"
              stroke="#E9B890"
              strokeWidth="5"
              strokeLinecap="round"
              animate={{ rotate: [-14, 10, -14] }}
              transition={{ duration: 0.32, delay, repeat: Infinity }}
              style={{ originX: '20px', originY: '35px' }}
            />
            <motion.path
              d="M44 35 Q57 20 54 8"
              stroke="#E9B890"
              strokeWidth="5"
              strokeLinecap="round"
              animate={{ rotate: [14, -10, 14] }}
              transition={{ duration: 0.32, delay, repeat: Infinity }}
              style={{ originX: '44px', originY: '35px' }}
            />
          </>
        )}

        {/* Fluttering Phulkari Dupatta for female dancer */}
        {isWoman && (
          <path
            d="M16 32 Q6 46 11 64 M48 32 Q58 46 53 64"
            stroke="#FFE299"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Hopping Bhangra legs */}
        <motion.path
          d="M25 56 L18 73 L24 78"
          stroke="#FFF5DE"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: [-9, 9, -9] }}
          transition={{ duration: 0.64, delay, repeat: Infinity }}
          style={{ originX: '25px', originY: '56px' }}
        />
        <motion.path
          d="M39 56 L46 73 L40 78"
          stroke="#FFF5DE"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: [9, -9, 9] }}
          transition={{ duration: 0.64, delay, repeat: Infinity }}
          style={{ originX: '39px', originY: '56px' }}
        />

        {/* Outfit */}
        {isWoman ? (
          <>
            <path d="M21 32 H43 L50 60 Q32 65 14 60 Z" fill={kurtaColor} stroke="#FFE299" strokeWidth="1.2" />
            <path d="M16 55 Q32 60 48 55" stroke="#FFE299" strokeWidth="2" strokeDasharray="3 2" />
          </>
        ) : (
          <>
            <path d="M20 32 H44 L45 57 Q32 61 19 57 Z" fill={kurtaColor} stroke="#C59B38" strokeWidth="1.1" />
            <path d="M22 32 H42 L41 48 H23 Z" fill={isDholi ? '#F29F18' : '#9E2D20'} stroke="#FFE299" strokeWidth="0.8" />
          </>
        )}

        {/* Slung Dhol drum for Dholi player leading the parade */}
        {isDholi && (
          <g>
            <rect x="20" y="39" width="26" height="14" rx="4" fill="#9E2D20" stroke="#FFE299" strokeWidth="1.4" />
            <path d="M24 39 L30 53 L36 39 L42 53" stroke="#FFE299" strokeWidth="1" />
          </g>
        )}

        {/* Smiling Face */}
        <circle cx="32" cy="21" r="9.5" fill="#E9B890" stroke="#4B1018" strokeWidth="0.8" />
        <circle cx="29" cy="20" r="1.2" fill="#2B070B" />
        <circle cx="35" cy="20" r="1.2" fill="#2B070B" />
        <path d="M28.5 24 Q32 28.5 35.5 24" stroke="#781117" strokeWidth="1.3" strokeLinecap="round" />

        {/* Turban with Bhangra fan crest (Turla) or Bridal Dupatta */}
        {isWoman ? (
          <>
            <path d="M22 18 Q32 6 42 18" fill="#9E2D20" stroke="#FFE299" strokeWidth="1.2" />
            <circle cx="32" cy="14" r="1.6" fill="#FFE299" />
          </>
        ) : (
          <>
            <path d="M21 17 C20 7, 44 7, 43 17 Q32 13 21 17 Z" fill={turbanColor} stroke="#FFE299" strokeWidth="1.15" />
            <path d="M32 10 L25 1 L35 5 L39 0 L36 10 Z" fill="#FFE299" />
          </>
        )}
      </svg>
    </motion.div>
  );
}

/**
 * Twin floating corner medallions (Left: Flowers dual-cannon, Right: Dhol)
 * visible ONLY after the Haveli Doors open (`visible={entered}`).
 * Tapping Dhol ducks kudmayi.mp3, plays `public/dhol.mp3` (with Web Audio fallback),
 * pulses the horizon in warm butter-gold, and sends a joyful Bhangra parade dancing
 * from left to right right above the bottom 5-tab dock!
 */
export default function BhangraDholOverlay({ visible = true }) {
  const [paradeKey, setParadeKey] = useState(0);
  const [dancing, setDancing] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  if (!visible) return null;

  const triggerFlowers = () => {
    playTempleBell();
    try { navigator.vibrate?.(16); } catch { /* ignore */ }
    const w = window.innerWidth;
    const h = window.innerHeight;
    // 4A: Dual side-cannon bursts from both bottom corners!
    window.dispatchEvent(new CustomEvent('wedding-petal-burst', { detail: { x: Math.max(40, w * 0.14), y: h - 100 } }));
    window.dispatchEvent(new CustomEvent('wedding-petal-burst', { detail: { x: Math.min(w - 40, w * 0.86), y: h - 100 } }));
    toast('पुष्प वर्षा · Showering flowers & blessings!');
  };

  const triggerDhol = () => {
    soundEngine.playDhol(playBhangraDholGroove);
    try { navigator.vibrate?.([22, 40, 22, 55, 24, 45, 26]); } catch { /* ignore */ }
    setParadeKey((k) => k + 1);
    setDancing(true);
    const w = window.innerWidth;
    const h = window.innerHeight;
    window.dispatchEvent(new CustomEvent('wedding-petal-burst', { detail: { x: w * 0.5, y: h - 95 } }));
    toast('बल्ले बल्ले! Dhol beats & Bhangra parade!');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDancing(false), 4600);
  };

  return (
    <>
      {/* 3B + 3C: Golden beat-glow horizon + Bottom-Edge Bhangra Parade (no blocking box!) */}
      <AnimatePresence>
        {dancing && (
          <motion.div
            key={`glow-${paradeKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.7, 1, 0.6, 0.95, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4.4, ease: 'easeInOut' }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-[66px] z-30 h-32"
            style={{
              background:
                'radial-gradient(ellipse 80% 90% at 50% 100%, rgba(255, 226, 153, 0.34) 0%, rgba(200, 75, 42, 0.16) 48%, transparent 78%)',
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {dancing && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-[68px] z-30 flex justify-center overflow-hidden"
          >
            <div className="relative h-[106px] w-full max-w-[540px] overflow-hidden">
              <motion.div
                key={`parade-${paradeKey}`}
                initial={{ x: '-95%' }}
                animate={{ x: '115%' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 4.4, ease: 'linear' }}
                className="absolute bottom-0 left-0 flex items-end gap-2.5"
              >
                <ParadeCharacter role="man1" delay={0.18} />
                <ParadeCharacter role="woman" delay={0.08} />
                <ParadeCharacter role="man2" delay={0.22} />
                <ParadeCharacter role="dholi" delay={0} />
              </motion.div>

              {/* Floating musical notes dancing across the parade */}
              {['♪', '♫', '♪'].map((note, idx) => (
                <motion.span
                  key={`${paradeKey}-${idx}`}
                  initial={{ x: 40 + idx * 140, y: 58, opacity: 0 }}
                  animate={{ y: [58, 10], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.4, delay: idx * 0.45, repeat: 2 }}
                  className="absolute text-lg font-bold text-[#FFE299] drop-shadow"
                >
                  {note}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 1A: Twin Floating Corner Medallions above the 5-Tab Bottom Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[76px] z-40 flex justify-center px-3">
        <div className="flex w-full max-w-[512px] items-center justify-between">
          {/* Left: Flowers Button */}
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.25 }}
            whileTap={{ scale: 0.88 }}
            onClick={triggerFlowers}
            aria-label="Shower flowers and petals"
            className="pointer-events-auto flex h-12 w-12 flex-col items-center justify-center rounded-full border-2 border-[#FFE299] bg-[#4B1018]/95 text-[#FFE299] shadow-[0_8px_22px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:scale-105 hover:bg-[#9E2D20]"
          >
            <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="14"
                  cy="7.5"
                  rx="3.2"
                  ry="5"
                  fill="#F29F18"
                  stroke="#FFE299"
                  strokeWidth="0.6"
                  transform={`rotate(${deg} 14 14)`}
                />
              ))}
              <circle cx="14" cy="14" r="3.4" fill="#9E2D20" stroke="#FFE299" strokeWidth="0.7" />
            </svg>
            <span className="mt-[1px] text-[6.5px] font-bold uppercase leading-none tracking-[0.08em]">
              Flowers
            </span>
          </motion.button>

          {/* Right: Dhol / Bhangra Parade Button */}
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={dancing ? { scale: [1, 1.13, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
            transition={
              dancing
                ? { duration: 0.44, repeat: Infinity }
                : { type: 'spring', stiffness: 280, damping: 20, delay: 0.32 }
            }
            whileTap={{ scale: 0.88 }}
            onClick={triggerDhol}
            aria-label="Play Punjabi Dhol beat and Bhangra parade"
            className={`pointer-events-auto flex h-12 w-12 flex-col items-center justify-center rounded-full border-2 border-[#FFE299] text-[#FFE299] shadow-[0_8px_22px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:scale-105 ${
              dancing ? 'bg-[#C84B2A] shadow-[0_0_24px_rgba(255,226,153,0.85)]' : 'bg-[#4B1018]/95 hover:bg-[#C84B2A]'
            }`}
          >
            <svg viewBox="0 0 32 24" className="h-[18px] w-6" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="24" height="14" rx="4" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.4" />
              <path d="M9 5 L14 19 L19 5 L23 19" stroke="#FFE299" strokeWidth="1.1" strokeLinejoin="round" />
              <ellipse cx="4.5" cy="12" rx="1.8" ry="6.2" fill="#FFF5DE" stroke="#FFE299" strokeWidth="0.8" />
              <ellipse cx="27.5" cy="12" rx="1.8" ry="6.2" fill="#FFF5DE" stroke="#FFE299" strokeWidth="0.8" />
            </svg>
            <span className="mt-[1px] text-[6.5px] font-bold uppercase leading-none tracking-[0.08em]">
              Dhol
            </span>
          </motion.button>
        </div>
      </div>
    </>
  );
}
