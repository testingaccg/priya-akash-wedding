import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Music2, Heart, Flame, Gift } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';

const EASE = [0.22, 1, 0.36, 1];

/* ========================================================================= */
/* REAL WEB AUDIO: DHOL, SHEHNAI, TEMPLE BELL, SHANKHA & COINS               */
/* ========================================================================= */
let ctx;
function getCtx() {
  if (!ctx && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) ctx = new AudioCtx();
  }
  if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

export function playDholBeat() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;
  const hit = (t, fStart, fEnd, dur, vol) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(fStart, t);
    o.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur);
  };
  hit(now, 142, 48, 0.22, 0.36);
  hit(now + 0.18, 128, 44, 0.16, 0.25);
  hit(now + 0.32, 295, 112, 0.13, 0.28);
  hit(now + 0.5, 150, 48, 0.28, 0.38);
}

export function playShehnaiPhrase() {
  const c = getCtx();
  if (!c) return;
  const notes = [293.66, 329.63, 392.0, 440.0, 392.0, 329.63];
  let t = c.currentTime;
  notes.forEach((freq, i) => {
    const o = c.createOscillator();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq, t);
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq * 2.2, t);
    f.Q.setValueAtTime(4.5, t);
    const dur = i === notes.length - 1 ? 0.58 : 0.22;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
    t += dur * 0.88;
  });
}

export function playTempleBell() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;
  [880, 1760, 2640].forEach((freq, idx) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.12 / (idx + 1), now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.9 / (idx + 1) + 0.2);
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + 1.2);
  });
}

export function playCoinChime() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;
  [1318.5, 1760].forEach((freq, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now + i * 0.07);
    g.gain.setValueAtTime(0.1, now + i * 0.07);
    g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
    o.connect(g);
    g.connect(c.destination);
    o.start(now + i * 0.07);
    o.stop(now + i * 0.07 + 0.38);
  });
}

export function playRealShankha() {
  try {
    soundEngine.playShankha?.();
  } catch {
    playShehnaiPhrase();
  }
}

function burstFromEvent(e) {
  const r = e?.currentTarget?.getBoundingClientRect?.();
  window.dispatchEvent(
    new CustomEvent('wedding-petal-burst', {
      detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined,
    })
  );
}

/* ========================================================================= */
/* REUSABLE IVORY-VELVET PUNJABI HINDU GROOM PAGDI (Reference-Matched)       */
/* ========================================================================= */
function PunjabiPagdi({ cx = 40, cy = 44, scale = 1 }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Sculpted pleated fan crest (turra) */}
      <g>
        <path
          d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6 C16 -10, 4 -12, -12 -14 Z"
          fill="#F4E7CA"
          stroke="#C59B38"
          strokeWidth="1.2"
        />
        <path d="M2 -13 L-9 -23 M3 -13 L-2 -31 M4 -13 L8 -32 M5 -13 L17 -28 M6 -12 L24 -20 M6 -11 L26 -11" stroke="#CBB183" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M3 -13 L3 -32 M5 -13 L13 -30 M6 -12 L21 -24" stroke="#FFFBF0" strokeWidth="0.6" opacity="0.8" />
        <path
          d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6"
          fill="none"
          stroke="#7A131A"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M-12 -14 C-14 -26, -3 -36, 12 -33 C25 -30, 31 -19, 25 -6"
          fill="none"
          stroke="#FFE299"
          strokeWidth="1.4"
          strokeDasharray="1.6 2.1"
          strokeLinecap="round"
        />
      </g>

      {/* White tri-plume kalgi feather */}
      <g>
        <path d="M1 -15 C-5 -25, -9 -32, -13 -35 C-7 -33, -1 -28, 3 -18 Z" fill="#FFFFFF" stroke="#E5D8BF" strokeWidth="0.45" opacity="0.95" />
        <path d="M2 -15 C2 -28, 3 -39, 7 -45 C7 -36, 6 -26, 4 -16 Z" fill="#FFFFFF" stroke="#E5D8BF" strokeWidth="0.45" opacity="0.98" />
        <path d="M4 -15 C8 -25, 13 -31, 18 -34 C13 -28, 9 -22, 6 -15 Z" fill="#FFFDF7" stroke="#E5D8BF" strokeWidth="0.45" opacity="0.92" />
      </g>

      {/* Right under-wrap */}
      <path d="M-2 2 L20 -13 C23 -5, 23 2, 20 7 C12 9, 4 7, -2 2 Z" fill="#E9D8B4" stroke="#B89448" strokeWidth="0.9" />
      <path d="M4 -1 L20 -3 M6 3 L19 1" fill="none" stroke="#C59B38" strokeWidth="0.95" strokeDasharray="1.4 1.3" />

      {/* Left velvet crown */}
      <path d="M-22 2 C-24 -6, -22 -14, -14 -16 C-6 -17, 2 -14, 7 -9 L-16 8 C-20 6, -22 4, -22 2 Z" fill="#F2E4C6" stroke="#B89448" strokeWidth="0.9" />
      <path d="M-21 -9 L-6 -11 M-21 -5 L-2 -7" fill="none" stroke="#C59B38" strokeWidth="0.95" strokeDasharray="1.3 1.2" />

      {/* Main diagonal wrap band */}
      <path d="M-22 3 C-12 2, 2 -7, 13 -16 L18 -11 C10 1, -2 9, -15 9 C-19 9, -22 7, -22 3 Z" fill="#FAF2DF" stroke="#B89448" strokeWidth="0.95" />
      <path d="M-21 5 C-11 3, 2 -5, 14 -14" fill="none" stroke="#7A131A" strokeWidth="2.9" strokeLinecap="round" />
      <path d="M-21 4 C-11 2, 2 -6, 13 -15" fill="none" stroke="#FFE299" strokeWidth="1.5" strokeDasharray="1.5 1.8" strokeLinecap="round" />
      <path d="M-20 7 C-10 5, 3 -3, 15 -12" fill="none" stroke="#FFFBF0" strokeWidth="0.95" strokeDasharray="0.9 1.9" strokeLinecap="round" />

      {/* Ornate teardrop Sarpech brooch with ruby stone & dangling drops */}
      <g transform="translate(0, -4)">
        <path d="M-1 -6 C1 -12, 5 -16, 8 -18 C6 -13, 4 -9, 3 -4 Z" fill="#F2D178" stroke="#7A5A1A" strokeWidth="0.6" />
        <circle cx="8.5" cy="-14.5" r="1.4" fill="#9E1420" stroke="#FFE299" strokeWidth="0.4" />
        <path d="M0 -8 C4.5 -5, 6 0, 4.5 5 C3 8.5, 0 10.5, 0 10.5 C0 10.5, -3 8.5, -4.5 5 C-6 0, -4.5 -5, 0 -8 Z" fill="#FFE299" stroke="#6E4E16" strokeWidth="0.7" />
        <ellipse cx="0" cy="1.8" rx="3.3" ry="4.4" fill="#FFFBF0" stroke="#8F6A20" strokeWidth="0.55" />
        <path d="M0 -1.4 C1.8 0.2, 2 2.6, 0 4.6 C-2 2.6, -1.8 0.2, 0 -1.4 Z" fill="#9E1420" />
        <circle cx="-0.6" cy="1.2" r="0.55" fill="#FFF5DE" opacity="0.85" />
        <line x1="0" y1="10.2" x2="0" y2="12" stroke="#FFE299" strokeWidth="0.6" />
        <ellipse cx="0" cy="13.1" rx="1.2" ry="1.8" fill="#9E1420" stroke="#FFE299" strokeWidth="0.35" />
      </g>
    </g>
  );
}

/* Crisp clickable step progress bar showing exact sequence inside every stage */
function StepTimeline({ labels, current, onJump }) {
  return (
    <div className="mx-auto mt-3 flex max-w-[390px] items-center justify-between gap-1 px-1">
      {labels.map((lbl, idx) => {
        const done = idx < current;
        const active = idx === current;
        return (
          <button
            key={lbl}
            type="button"
            onClick={() => onJump?.(idx)}
            className="flex flex-1 flex-col items-center gap-1 focus:outline-none"
          >
            <span
              className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                active
                  ? 'bg-[#FFE299] shadow-[0_0_8px_#FFE299]'
                  : done
                  ? 'bg-[#FFE299]/65'
                  : 'bg-[#FFF5DE]/20'
              }`}
            />
            <span
              className={`text-[7.5px] font-bold uppercase tracking-[0.1em] transition-colors ${
                active ? 'text-[#FFE299]' : done ? 'text-[#FFF5DE]/80' : 'text-[#FFF5DE]/45'
              }`}
            >
              {lbl}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* Reusable Full Royal Indian Bridal Lehenga Character for Priya (Sabyasachi / Rajasthani-Baniya look):
   flared embroidered Kalidar lehenga skirt, fitted zari choli, kamarbandh, sheer scalloped dupatta veil,
   borla/maang-tikka, matha-patti pearls, jhumkas, nath with cheek chain, choker + rani haar, and chooda/kalire. */
function BridalPriya({ x = 0, y = 0, scale = 1, smiling = false, blush = 0.35, garland = false, tossArm = false }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Back sheer crimson & gold dupatta / odhni drape fanning gracefully behind lehenga */}
      <path
        d="M-19 -28 C-30 -6, -34 26, -36 56 Q-14 62 0 58 Q14 62 36 56 C34 26, 30 -6, 19 -28 Z"
        fill="#7A131A"
        opacity="0.88"
        stroke="#FFE299"
        strokeWidth="1"
      />

      {/* Full Flared Kalidar Lehenga Skirt */}
      <path
        d="M-13 10 Q0 13 13 10 L33 62 Q0 69 -33 62 Z"
        fill="#B52B22"
        stroke="#FFE299"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Vertical embroidered golden panel seams (Kalidar flare) */}
      <path d="M-7 11 L-20 63 M0 12 L0 65 M7 11 L20 63" stroke="#FFE299" strokeWidth="0.65" opacity="0.58" />
      {/* Subtle shimmering zari embroidery motifs across skirt */}
      {[-15, 0, 15].map((mx) => (
        <circle key={`e1-${mx}`} cx={mx} cy="34" r="1.1" fill="#FFE299" opacity="0.85" />
      ))}
      {[-22, -11, 0, 11, 22].map((mx) => (
        <circle key={`e2-${mx}`} cx={mx} cy="48" r="1.25" fill="#FFE299" opacity="0.9" />
      ))}
      {/* Rich ornate wide antique-gold & scalloped Zari hem border */}
      <path d="M-31 55 Q0 62 31 55 L33 62 Q0 69 -33 62 Z" fill="#C59B38" stroke="#FFE299" strokeWidth="0.9" />
      <path d="M-30 58 Q0 65 30 58" fill="none" stroke="#4B1018" strokeWidth="0.7" strokeDasharray="2 2.2" />

      {/* Ornate Golden Kamarbandh (Waist Belt) */}
      <path d="M-13 9 Q0 13 13 9" fill="none" stroke="#FFE299" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="0" cy="11" r="1.9" fill="#FFFBF0" stroke="#9E1420" strokeWidth="0.6" />

      {/* Fitted Embroidered Choli (Blouse) */}
      <path
        d="M-14 -14 Q0 -11 14 -14 L12 9 Q0 12 -12 9 Z"
        fill="#9E211D"
        stroke="#FFE299"
        strokeWidth="1.05"
      />
      {/* Sweetheart gold zari neckline */}
      <path d="M-9 -13 Q0 -5 9 -13" fill="none" stroke="#FFE299" strokeWidth="1.15" />

      {/* Sleeves, hands & sparkling Bridal Chooda + hanging Kalire */}
      {tossArm ? (
        <g>
          {/* Left arm raised back over shoulder tossing puffed rice */}
          <motion.path
            d="M-13 -10 Q-26 -24 -22 -36"
            fill="none"
            stroke="#F0C4A0"
            strokeWidth="5.4"
            strokeLinecap="round"
            animate={{ rotate: [-12, 8, -12] }}
            transition={{ duration: 0.72, repeat: Infinity }}
            style={{ originX: '-13px', originY: '-10px' }}
          />
          <circle cx="-22" cy="-35" r="3" fill="#F0C4A0" />
          {/* Right arm resting gracefully */}
          <path d="M13 -10 Q21 2 18 12" fill="none" stroke="#F0C4A0" strokeWidth="5" strokeLinecap="round" />
          <path d="M15 6 L21 7" stroke="#FFE299" strokeWidth="2" />
          <path d="M15 8.5 L21 9.5" stroke="#C84B2A" strokeWidth="1.6" />
        </g>
      ) : (
        <g>
          <path d="M-13 -10 Q-22 2 -14 14" fill="none" stroke="#F0C4A0" strokeWidth="5" strokeLinecap="round" />
          <path d="M13 -10 Q22 2 14 14" fill="none" stroke="#F0C4A0" strokeWidth="5" strokeLinecap="round" />
          {/* Chooda bangles (ivory/crimson/gold) */}
          <path d="M-18 8 L-13 6 M18 8 L13 6" stroke="#FFFBF0" strokeWidth="1.8" />
          <path d="M-17 10.5 L-12 8.5 M17 10.5 L12 8.5" stroke="#FFE299" strokeWidth="1.6" />
          {/* Tiny shimmering hanging Kalire drops */}
          <path d="M-15 11 L-16 18 M15 11 L16 18" stroke="#FFE299" strokeWidth="0.9" />
          <circle cx="-16" cy="19" r="1.5" fill="#FFE299" />
          <circle cx="16" cy="19" r="1.5" fill="#FFE299" />
        </g>
      )}

      {/* Layered Bridal Choker & Rani Haar Necklace */}
      <path d="M-7.5 -14 Q0 -10 7.5 -14" fill="none" stroke="#FFE299" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="0" cy="-10.5" r="1.4" fill="#9E1420" stroke="#FFE299" strokeWidth="0.5" />
      <path d="M-9.5 -12 Q0 4 9.5 -12" fill="none" stroke="#FFE299" strokeWidth="1.25" strokeDasharray="1.8 1.5" />
      <circle cx="0" cy="-2" r="2.1" fill="#FFE299" stroke="#7A131A" strokeWidth="0.6" />

      {/* Neck & Head */}
      <rect x="-5.2" y="-23" width="10.4" height="10" rx="3.5" fill="#F0C4A0" />

      {/* Dark Bridal Hair Bun & Jasmine Gajra accents */}
      <circle cx="0" cy="-35" r="17.5" fill="#2B070B" />
      {[-12, -7, 7, 12].map((gx) => (
        <circle key={gx} cx={gx} cy={-44 + Math.abs(gx) * 0.25} r="1.25" fill="#FFFBF0" opacity="0.9" />
      ))}

      {/* Translucent Bridal Odhni Veil framing head with golden Kiran scalloped edge */}
      <path
        d="M-21 -22 Q-20 -51 0 -54 Q20 -51 21 -22"
        fill="#9E211D"
        opacity="0.92"
        stroke="#FFE299"
        strokeWidth="2.2"
      />
      <path
        d="M-21 -22 Q-18 -49 0 -52 Q18 -49 21 -22"
        fill="none"
        stroke="#FFFBF0"
        strokeWidth="0.9"
        strokeDasharray="1.4 2.4"
      />

      {/* Face */}
      <circle cx="0" cy="-33" r="13.8" fill="#F0C4A0" stroke="#4B1018" strokeWidth="0.85" />

      {/* Sparkling Jhumka Earrings peeking beneath veil */}
      {[-14.5, 14.5].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy="-29" r="2.1" fill="#FFE299" stroke="#7A131A" strokeWidth="0.5" />
          <path d={`M${ex - 2.3} -26 H${ex + 2.3} L${ex} -21.5 Z`} fill="#FFE299" />
        </g>
      ))}

      {/* Iconic Rajasthani Borla (Maang-Tikka) & Matha-Patti Pearl Trim */}
      <path d="M-12 -40 Q0 -48 12 -40" fill="none" stroke="#FFE299" strokeWidth="1.25" strokeDasharray="1.6 1.5" />
      <line x1="0" y1="-48" x2="0" y2="-41" stroke="#FFE299" strokeWidth="1.3" />
      <circle cx="0" cy="-40" r="2.5" fill="#FFE299" stroke="#9E1420" strokeWidth="0.7" />
      {/* Tiny crimson Bindi */}
      <circle cx="0" cy="-36.5" r="1.4" fill="#9E1420" />

      {/* Warm Kohl-lined Eyes & Delicate Brows */}
      <path d="M-7.5 -35 Q-5 -36.8 -2.8 -35 M2.8 -35 Q5 -36.8 7.5 -35" fill="none" stroke="#2B070B" strokeWidth="0.8" strokeLinecap="round" />
      <circle cx="-5.2" cy="-32.5" r="1.5" fill="#2B070B" />
      <circle cx="5.2" cy="-32.5" r="1.5" fill="#2B070B" />

      {/* Delicate Golden Rajasthani Nath (Nose Ring + Cheek Chain) */}
      <circle cx="4.2" cy="-28.5" r="2.6" fill="none" stroke="#FFE299" strokeWidth="1.15" />
      <path d="M6.5 -28.8 Q10.5 -29.5 13.5 -28" fill="none" stroke="#FFE299" strokeWidth="0.6" strokeDasharray="1.1 1" />

      {/* Soft Blush & Serene Smile */}
      <ellipse cx="-8.2" cy="-29" rx="2.6" ry="1.5" fill="#D94F30" opacity={blush} />
      <ellipse cx="8.2" cy="-29" rx="2.6" ry="1.5" fill="#D94F30" opacity={blush} />
      <path
        d={smiling ? 'M-4.5 -26 Q0 -21 4.5 -26' : 'M-3.8 -26 Q0 -23.5 3.8 -26'}
        fill="none"
        stroke="#781117"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Draped Varmala Garland when exchanged! */}
      <motion.path
        d="M-12 -12 Q0 18 12 -12"
        fill="none"
        stroke="#FFE299"
        strokeWidth="5.2"
        strokeDasharray="4.2 2.4"
        strokeLinecap="round"
        animate={{ opacity: garland ? 1 : 0, scale: garland ? 1 : 0.55 }}
        style={{ originX: '0px', originY: '-12px' }}
      />
    </g>
  );
}

/* Shared theater stage wrapper */
function TheaterFrame({ onClick, ariaLabel, badge, pulse, children }) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(e);
        }
      }}
      aria-label={ariaLabel}
      className="group relative flex h-[204px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-[#C59B38] bg-[#3B0910] shadow-[inset_0_0_24px_rgba(0,0,0,0.28),0_14px_30px_-10px_rgba(0,0,0,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE299]"
    >
      <div className="pointer-events-none absolute inset-[4px] z-[8] rounded-lg border border-[#FFE299]/35" />

      {pulse && (
        <motion.span
          key={pulse}
          initial={{ scale: 0.3, opacity: 0.85 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="pointer-events-none absolute z-[9] h-24 w-24 rounded-full border-2 border-[#FFE299] bg-[#FFE299]/18"
        />
      )}

      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-[#FFE299] bg-[#4B1018] px-2.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#FFE299] shadow-md">
        {badge}
      </span>

      <span className="pointer-events-none absolute bottom-2.5 right-3 z-10 rounded-full bg-[#4B1018]/90 px-2 py-0.5 text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#FFE299] opacity-90 transition group-hover:opacity-100">
        Tap Stage
      </span>

      {children}
    </div>
  );
}

/* ========================================================================= */
/* 1. BARAAT · बारात — Sculptural White Marwari Ghodi + Real Trotting Gait   */
/* ========================================================================= */
function BaraatStage({ lang }) {
  const [step, setStep] = useState(0); // 0 ready -> 1 dhol starts -> 2 full procession -> 3 arrived!
  const [bounce, setBounce] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const advance = (e) => {
    const next = step >= 3 ? 0 : step + 1;
    setStep(next);
    setBounce(true);
    playDholBeat();
    if (next === 3) {
      burstFromEvent(e);
      toast('बैंड बाजा बारात · Akash has arrived at the gate!');
    } else if (next === 1) {
      toast('Dhum Dhum Taak! Dhol starts & the Ghodi prances!');
    } else if (next === 2) {
      toast('Balle Balle! Full Baraat marching toward the gate!');
    }
    try { navigator.vibrate?.(18); } catch { /* ignore */ }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setBounce(false), 620);
  };

  const ghodiX = step === 0 ? -12 : step === 1 ? 10 : step === 2 ? 32 : 52;
  const moving = step > 0 && step < 3;
  const arrived = step === 3;

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={advance}
        ariaLabel="Play Baraat procession animation"
        badge={step === 0 ? '8:00 PM · Ready' : arrived ? 'Arrived at Gate ✦' : `Step ${step} / 3 · Marching`}
        pulse={arrived ? `b-${step}` : bounce ? `p-${step}` : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          {/* Rich twilight sky gradient */}
          <rect x="0" y="0" width="280" height="145" fill="#3B0910" />
          <path d="M0 145 H280 V180 H0 Z" fill="#8C261B" />
          <line x1="0" y1="145" x2="280" y2="145" stroke="#FFE299" strokeWidth="1.4" />

          {/* Hanging festive fairy lights */}
          <path d="M0 22 Q70 46 140 20 Q210 46 280 22" fill="none" stroke="#FFE299" strokeWidth="0.9" opacity="0.7" />
          {[22, 50, 82, 114, 140, 168, 198, 228, 258].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={24 + Math.sin(i * 0.78) * 10}
              r="2.6"
              fill="#FFF7D6"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.4 + (i % 3) * 0.3, delay: i * 0.1, repeat: Infinity }}
            />
          ))}

          {/* Haveli Grand Gate on right */}
          <g transform="translate(220, 48)">
            <rect x="0" y="22" width="54" height="75" fill="#B53C23" stroke="#FFE299" strokeWidth="1.1" />
            <path d="M8 22 Q27 0 46 22 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.1" />
            <path d="M12 97 V52 Q27 36 42 52 V97 Z" fill="#FFE299" opacity="0.82" />
            <path d="M17 97 V56 Q27 44 37 56 V97 Z" fill="#FFF7D6" opacity="0.6" />
          </g>

          {/* Fireworks on Arrival */}
          {arrived && (
            <g>
              {[
                { cx: 68, cy: 52, c: '#FFE299' },
                { cx: 186, cy: 44, c: '#F29F18' },
              ].map((fw, fi) => (
                <g key={fi}>
                  {Array.from({ length: 10 }).map((_, k) => {
                    const ang = (k * Math.PI * 2) / 10;
                    return (
                      <motion.line
                        key={k}
                        x1={fw.cx}
                        y1={fw.cy}
                        x2={fw.cx + Math.cos(ang) * 21}
                        y2={fw.cy + Math.sin(ang) * 21}
                        stroke={fw.c}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 1 }}
                        animate={{ pathLength: [0, 1, 0], opacity: [1, 1, 0] }}
                        transition={{ duration: 0.95, delay: fi * 0.25, repeat: Infinity, repeatDelay: 0.8 }}
                      />
                    );
                  })}
                </g>
              ))}
            </g>
          )}

          {/* Moving Baraat Procession */}
          <g
            style={{
              transform: `translateX(${ghodiX}px)`,
              transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Dhol Player */}
            <g transform="translate(16, 89)">
              <motion.g animate={{ y: moving || bounce ? [0, -3, 0] : 0 }} transition={{ duration: 0.45, repeat: moving ? Infinity : 0 }}>
                <path d="M12 40 L7 56 M19 40 L24 56" stroke="#FFF5DE" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M8 22 Q15 18 22 22 L23 42 H7 Z" fill="#F29F18" stroke="#4B1018" strokeWidth="0.9" />
                <circle cx="15" cy="14" r="6" fill="#E9B890" />
                <path d="M8 13 Q15 4 22 13 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="0.8" />
                <rect x="13" y="25" width="16" height="12" rx="3.5" fill="#9E2D20" stroke="#FFE299" strokeWidth="1.2" />
                <path d="M16 25 L21 37 L26 25" stroke="#FFE299" strokeWidth="0.8" />
                <motion.line
                  x1="28"
                  y1="22"
                  x2="24"
                  y2="30"
                  stroke="#FFF5DE"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  animate={moving || bounce ? { rotate: [-28, 12, -28] } : {}}
                  transition={{ duration: 0.28, repeat: moving ? Infinity : 2 }}
                  style={{ originX: '28px', originY: '22px' }}
                />
                {(moving || bounce) && (
                  <motion.circle
                    cx="29"
                    cy="31"
                    r="6"
                    fill="none"
                    stroke="#FFE299"
                    strokeWidth="1.2"
                    animate={{ scale: [0.6, 2.2], opacity: [0.9, 0] }}
                    transition={{ duration: 0.55, repeat: moving ? Infinity : 0 }}
                    style={{ originX: '29px', originY: '31px' }}
                  />
                )}
              </motion.g>
            </g>

            {/* Spinning Royal Chhatri Umbrella */}
            <g transform="translate(114, 38)">
              <line x1="0" y1="12" x2="0" y2="56" stroke="#FFE299" strokeWidth="2" />
              <motion.g
                animate={{ rotate: moving || bounce ? [-6, 6, -6] : [-1.5, 1.5, -1.5] }}
                transition={{ duration: moving ? 0.55 : 2.8, repeat: Infinity }}
                style={{ originX: '0px', originY: '10px' }}
              >
                <path d="M-28 16 Q0 -4 28 16 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.3" />
                <path d="M-25 16 V21 M-13 16 V20 M0 16 V22 M13 16 V20 M25 16 V21" stroke="#FFE299" strokeWidth="1.2" />
                <circle cx="0" cy="2" r="2.4" fill="#FFE299" />
              </motion.g>
            </g>

            {/* SCULPTURAL ANATOMICAL WHITE MARWARI WEDDING GHODI (outer motion.g, inner translate locks hooves on road y=145!) */}
            <motion.g
              animate={{ y: moving ? [0, -3.5, 0] : bounce ? [0, -4.5, 0] : 0 }}
              transition={{ duration: moving ? 0.44 : 0.5, repeat: moving ? Infinity : 0, ease: 'easeInOut' }}
            >
              <g transform="translate(68, 72)">
              {/* Soft ground shadow */}
              <ellipse cx="48" cy="74" rx="34" ry="4" fill="#2B070B" opacity="0.45" />

              {/* Dust/petal puff behind rear hooves while trotting */}
              {(moving || bounce) && (
                <motion.circle
                  cx="16"
                  cy="70"
                  r="4"
                  fill="#FFE299"
                  animate={{ x: [-4, -18], y: [0, -8], scale: [0.6, 1.6], opacity: [0.55, 0] }}
                  transition={{ duration: 0.65, repeat: Infinity }}
                />
              )}

              {/* Long silky cascading tail */}
              <motion.path
                d="M16 32 C6 34, 2 44, 4 56 C5 62, 10 66, 8 69 C11 63, 12 56, 14 48 C15 41, 17 37, 19 34 Z"
                fill="#FFFBF0"
                stroke="#CBB183"
                strokeWidth="0.8"
                animate={{ rotate: moving || bounce ? [-8, 10, -8] : [-2, 3, -2] }}
                transition={{ duration: moving ? 0.48 : 2.2, repeat: Infinity }}
                style={{ originX: '16px', originY: '32px' }}
              />

              {/* BACK FAR LEG (articulated hock + golden hoof) */}
              <motion.g
                animate={moving ? { rotate: [10, -14, 10] } : {}}
                transition={{ duration: 0.48, repeat: Infinity }}
                style={{ originX: '24px', originY: '42px' }}
              >
                <path d="M24 42 L20 56 L22 72" fill="none" stroke="#E8D8BC" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19 72 H25" stroke="#C59B38" strokeWidth="3.2" strokeLinecap="round" />
              </motion.g>

              {/* FRONT FAR LEG (raised prance!) */}
              <motion.g
                animate={moving ? { rotate: [-18, 14, -18] } : { rotate: -10 }}
                transition={{ duration: 0.48, repeat: moving ? Infinity : 0 }}
                style={{ originX: '62px', originY: '42px' }}
              >
                <path d="M62 42 L68 54 L65 70" fill="none" stroke="#E8D8BC" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M62 70 H68" stroke="#C59B38" strokeWidth="3.2" strokeLinecap="round" />
              </motion.g>

              {/* BACK NEAR LEG */}
              <motion.g
                animate={moving ? { rotate: [-14, 10, -14] } : {}}
                transition={{ duration: 0.48, repeat: Infinity }}
                style={{ originX: '29px', originY: '44px' }}
              >
                <path d="M29 44 L23 58 L26 73" fill="none" stroke="#FFFBF0" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
                {/* Ankle ghungroo ornament */}
                <circle cx="25.5" cy="68" r="1.4" fill="#FFE299" stroke="#9E2D20" strokeWidth="0.6" />
                <path d="M23 73 H29" stroke="#FFE299" strokeWidth="3.2" strokeLinecap="round" />
              </motion.g>

              {/* FRONT NEAR LEG (proud high knee bend!) */}
              <motion.g
                animate={moving ? { rotate: [16, -20, 16] } : { rotate: 8 }}
                transition={{ duration: 0.48, repeat: moving ? Infinity : 0 }}
                style={{ originX: '58px', originY: '44px' }}
              >
                <path d="M58 44 L67 55 L64 71" fill="none" stroke="#FFFBF0" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="64.5" cy="66" r="1.4" fill="#FFE299" stroke="#9E2D20" strokeWidth="0.6" />
                <path d="M61 71 H67" stroke="#FFE299" strokeWidth="3.2" strokeLinecap="round" />
              </motion.g>

              {/* SCULPTED HORSE BODY (muscular hindquarters -> arched belly -> proud chest -> gracefully curved neck -> refined head & snout!) */}
              <path
                d="M16 34 C16 24, 26 22, 34 26 C40 28, 49 27, 56 23 C60 15, 65 8, 72 6 L75 1 L76 7 L80 4 L78 10 C82 14, 86 19, 89 23 C89 26, 86 29, 82 28 C78 27, 74 24, 72 22 C70 28, 69 36, 65 42 C60 48, 52 50, 44 48 C36 46, 26 48, 20 44 C16 42, 16 38, 16 34 Z"
                fill="#FFFBF0"
                stroke="#C59B38"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />

              {/* Subtle shoulder/haunch anatomical shading */}
              <path d="M22 30 Q26 38 34 42" fill="none" stroke="#E5D4B5" strokeWidth="1.4" opacity="0.7" />
              <path d="M56 32 Q62 38 64 41" fill="none" stroke="#E5D4B5" strokeWidth="1.4" opacity="0.7" />

              {/* Silky flowing arched Mane along neck */}
              <path
                d="M71 7 C65 8, 60 14, 57 22 C59 20, 61 19, 62 17 C64 13, 68 10, 72 9 Z"
                fill="#E8D8BC"
                stroke="#C59B38"
                strokeWidth="0.6"
              />

              {/* Marwari Horse Expressive Eye, Flared Nostril, Mouth & Forehead Jewel */}
              <circle cx="77" cy="14" r="1.4" fill="#2B070B" />
              <circle cx="77.4" cy="13.6" r="0.45" fill="#FFFBF0" />
              <circle cx="86.5" cy="23.2" r="0.95" fill="#7A5A48" />
              <path d="M84 26.5 Q87 26.8 88 25.5" fill="none" stroke="#A68C75" strokeWidth="0.7" />
              {/* Festive forehead plume (Kalgi) on horse */}
              <path d="M74 6 Q76 -2 80 1 Q77 3 75 7 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="0.6" />

              {/* Ornate crimson & gold bridle / harness */}
              <path d="M73 10 L82 22 L77 25 L68 16" fill="none" stroke="#9E2D20" strokeWidth="1.4" />
              <path d="M58 34 L70 29" fill="none" stroke="#FFE299" strokeWidth="1.2" />
              <circle cx="73" cy="10" r="1.4" fill="#FFE299" />
              <circle cx="82" cy="22" r="1.5" fill="#FFE299" />

              {/* Embroidered royal crimson velvet Jhool (saddle cloth) with gold scalloped trim & tassels */}
              <path
                d="M27 25 C34 28, 46 28, 53 25 L55 43 C47 47, 33 47, 25 43 Z"
                fill="#9E2D20"
                stroke="#FFE299"
                strokeWidth="1.2"
              />
              <path d="M29 31 Q40 35 51 31" fill="none" stroke="#FFE299" strokeWidth="0.9" strokeDasharray="2 2" />
              {[28, 34, 40, 46, 52].map((tx) => (
                <circle key={tx} cx={tx} cy="45.5" r="1.4" fill="#FFE299" />
              ))}

              {/* AKASH seated royally in the saddle holding the reins */}
              <g transform="translate(30, -10)">
                <path d="M3 22 C3 16 17 16 17 22 L19 37 H1 Z" fill="#FFF5DE" stroke="#C59B38" strokeWidth="1.1" />
                <path d="M5 20 L16 36" stroke="#C84B2A" strokeWidth="3.3" strokeLinecap="round" />
                {/* Arm holding golden reins */}
                <path d="M16 24 L30 28 L46 32" fill="none" stroke="#E9B890" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="29" y1="28" x2="50" y2="33" stroke="#FFE299" strokeWidth="1.1" />
                <circle cx="10" cy="11" r="7.2" fill="#E9B890" stroke="#4B1018" strokeWidth="0.75" />
                <circle cx="12.5" cy="10.2" r="0.9" fill="#2B070B" />
                <path d="M10.5 14 Q12.8 15.5 14.2 13.6" fill="none" stroke="#781117" strokeWidth="0.9" strokeLinecap="round" />
                <PunjabiPagdi cx={10} cy={7} scale={0.33} />
              </g>
              </g>
            </motion.g>
          </g>

          {/* Musical notes floating while marching */}
          {step > 0 && (
            <g>
              {[
                { x: 46, y: 74, d: 0 },
                { x: 118, y: 58, d: 0.35 },
              ].map((n, idx) => (
                <motion.text
                  key={`${step}-${idx}`}
                  x={n.x + ghodiX * 0.4}
                  y={n.y}
                  fill="#FFE299"
                  fontSize="14"
                  animate={{ y: [n.y, n.y - 24], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.2, delay: n.d, repeat: Infinity }}
                >
                  ♪
                </motion.text>
              ))}
            </g>
          )}
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['Ready', '1 · Dhol', '2 · March', '3 · Arrival']}
        current={step}
        onJump={(idx) => {
          setStep(idx);
          playDholBeat();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {lang === 'hi' ? 'रात्रि 8:00 बजे · बैंड, घोड़ी एवं ढोल' : '8:00 PM · Band, Ghodi & Dhol'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          {arrived ? 'Baraat Has Arrived!' : 'Baraat & Dhol Procession'}
        </h3>
        <p className="mx-auto mt-1 max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {step === 0 && 'Tap to start the dhol — watch Akash’s white Marwari ghodi prance under the swaying chhatri!'}
          {step === 1 && 'Dhol beats echo across the street — hooves lifting in rhythm. Keep tapping to march forward!'}
          {step === 2 && 'Full family bhangra beneath twinkling fairy lights — one last tap to reach the grand Haveli gate!'}
          {arrived && 'Cheers & fireworks light up Central Park Banquet as Akash arrives!'}
        </p>
        <button
          type="button"
          onClick={advance}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Music2 className="h-3.5 w-3.5" />
          {arrived ? 'Replay Baraat March' : `Beat Dhol & March (${step}/3)`}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. GATE ENTRY & TORAN · तोरण — Arm Touches Toran, Full 360° Aarti Circle  */
/* ========================================================================= */
function ToranStage({ lang }) {
  const [phase, setPhase] = useState(0); // 0 ready -> 1 touch toran -> 2 360° aarti -> 3 tilak complete!
  const [busy, setBusy] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const stepForward = (e) => {
    if (busy) return;
    if (phase >= 3) {
      setPhase(0);
      return;
    }
    const next = phase + 1;
    setPhase(next);
    setBusy(true);
    if (next === 1) {
      playTempleBell();
      toast('तोरण स्पर्श · Akash reaches up to touch the Toran!');
    } else if (next === 2) {
      playTempleBell();
      toast('आरती स्वागत · Circling the warm brass Aarti thali clockwise…');
    } else {
      playRealShankha();
      burstFromEvent(e);
      toast('तिलक एवं स्वागत · Tilak applied — welcome inside!');
    }
    timerRef.current = setTimeout(() => setBusy(false), 780);
  };

  const completed = phase === 3;

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={stepForward}
        ariaLabel="Interactive Gate Entry Toran and Aarti welcome"
        badge={phase === 0 ? 'At Gate' : phase === 1 ? '1 · Toran Touched' : phase === 2 ? '2 · Aarti Circle' : '3 · Welcomed ✦'}
        pulse={completed ? 'toran-done' : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="180" fill="#F2D7AA" />
          <path d="M56 180 V62 Q140 6 224 62 V180 Z" fill="#FFFBF0" stroke="#9E2D20" strokeWidth="3.5" />
          <path d="M66 180 V66 Q140 18 214 66 V180" fill="none" stroke="#C59B38" strokeWidth="1.5" />

          {/* Glowing clockwise Aarti blessing trail visible on phase 2 */}
          <motion.circle
            cx="128"
            cy="108"
            r="34"
            fill="none"
            stroke="#F29F18"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            animate={{ opacity: phase === 2 ? 0.9 : completed ? 0.25 : 0, rotate: phase === 2 ? 360 : 0 }}
            transition={{ opacity: { duration: 0.3 }, rotate: { duration: 1.2, ease: 'linear' } }}
            style={{ originX: '128px', originY: '108px' }}
          />

          {/* Hanging Toran Garland (physically swings + drops petals when touched!) */}
          <motion.g
            animate={phase >= 1 ? { rotate: [0, 7, -5, 3, -1, 0] } : {}}
            transition={{ duration: 0.95 }}
            style={{ originX: '140px', originY: '36px' }}
          >
            <path d="M66 54 Q103 76 140 50 Q177 76 214 54" fill="none" stroke="#C59B38" strokeWidth="2" />
            {[86, 108, 130, 150, 172, 194].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={60 + (i % 2) * 5} r="5.5" fill={i % 2 === 0 ? '#F29F18' : '#C84B2A'} stroke="#4B1018" strokeWidth="0.6" />
                <circle cx={x} cy={60 + (i % 2) * 5} r="1.8" fill="#FFE299" />
              </g>
            ))}
            <path d="M128 48 Q140 34 152 48 L140 58 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.1" />
            <circle cx="140" cy="47" r="3" fill="#FFE299" />
          </motion.g>

          {/* Falling petals released from Toran when touched */}
          {phase >= 1 &&
            [118, 140, 162].map((px, i) => (
              <motion.ellipse
                key={`tp-${phase}-${px}`}
                cx={px}
                cy={58}
                rx="3.2"
                ry="2"
                fill={i % 2 === 0 ? '#F29F18' : '#C84B2A'}
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: 95, rotate: 180, opacity: 0 }}
                transition={{ duration: 1.1, delay: i * 0.1 }}
              />
            ))}

          {/* AKASH rising on tiptoe to touch Toran on phase 1! */}
          <motion.g
            animate={{ y: phase === 1 ? -8 : 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            <g transform="translate(88, 72)">
              <path d="M10 112 C10 82 22 72 40 72 C58 72 70 82 70 112 Z" fill="#FFF5DE" stroke="#C59B38" strokeWidth="1.5" />
              <path d="M24 76 L56 109" stroke="#C84B2A" strokeWidth="6" strokeLinecap="round" />
              <rect x="33" y="62" width="14" height="14" rx="4" fill="#E9B890" />
              <circle cx="40" cy="48" r="18" fill="#E9B890" stroke="#4B1018" strokeWidth="1" />
              <PunjabiPagdi cx={40} cy={35} scale={0.78} />

              {/* Tilak + Akshat rice grains bloom on phase 3 */}
              <motion.g animate={{ opacity: completed ? 1 : 0, scale: completed ? 1 : 0.4 }} style={{ originX: '40px', originY: '42px' }}>
                <path d="M40 38 V45" stroke="#C84B2A" strokeWidth="3" strokeLinecap="round" />
                <circle cx="38.5" cy="41" r="0.9" fill="#FFFBF0" />
                <circle cx="41.5" cy="42.5" r="0.9" fill="#FFFBF0" />
              </motion.g>

              <circle cx="33" cy="49" r="2" fill="#2B070B" />
              <circle cx="47" cy="49" r="2" fill="#2B070B" />
              <path d={completed ? 'M34 56 Q40 62 46 56' : 'M35 56 Q40 59 45 56'} fill="none" stroke="#781117" strokeWidth="1.5" strokeLinecap="round" />

              {/* Reaching arm lifting upward to touch the Toran on phase 1! */}
              <motion.path
                d="M58 80 Q74 44 54 -12"
                fill="none"
                stroke="#E9B890"
                strokeWidth="7"
                strokeLinecap="round"
                animate={{ opacity: phase === 1 ? 1 : 0, pathLength: phase === 1 ? 1 : 0.15 }}
                transition={{ duration: 0.45 }}
              />
            </g>
          </motion.g>

          {/* Welcoming Aarti Thali sweeping in a FULL clockwise circle on phase 2! */}
          <motion.g
            animate={
              phase === 2
                ? { x: [0, -30, -58, -32, 0], y: [0, -32, -8, 16, 0] }
                : { x: 0, y: 0 }
            }
            transition={{ duration: 1.05, ease: 'easeInOut' }}
          >
            <g transform="translate(198, 126)">
              <path d="M24 8 L58 18" stroke="#E9B890" strokeWidth="8.5" strokeLinecap="round" />
              <path d="M36 6 L34 17" stroke="#C84B2A" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M40 7 L38 18" stroke="#FFE299" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx="0" cy="4" rx="26" ry="10" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="1.4" />
              <ellipse cx="10" cy="3" rx="5" ry="2.5" fill="#C84B2A" />
              <path d="M-4 3 Q1 9 6 3 Z" fill="#9E2D20" />
              <motion.path
                d="M1 -10 Q5 -4 1 2 Q-3 -4 1 -10 Z"
                fill="#FFE299"
                stroke="#F29F18"
                strokeWidth="0.7"
                animate={{ scaleY: [1, 1.25, 0.95, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                style={{ originX: '1px', originY: '2px' }}
              />
              <circle cx="1" cy="-3" r="11" fill="#FFE299" opacity={phase >= 2 ? 0.38 : 0.16} />
            </g>
          </motion.g>
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['At Gate', '1 · Toran', '2 · Aarti', '3 · Tilak']}
        current={phase}
        onJump={(idx) => {
          setPhase(idx);
          playTempleBell();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {lang === 'hi' ? 'तोरण एवं आरती स्वागत' : 'Rajasthani Tradition · Warm Welcome'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          {completed ? 'Welcome Inside!' : 'Gate Entry & Toran'}
        </h3>
        <p className="mx-auto mt-1 max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {phase === 0 && 'Tap to watch Akash rise and touch the wooden Toran hanging across the sandstone wedding gate.'}
          {phase === 1 && 'Toran swung & petals dropped! Next, circle the glowing brass Aarti thali clockwise.'}
          {phase === 2 && 'Warm Aarti circle complete — tap once more to apply the auspicious Tilak & Akshat!'}
          {completed && 'Tilak applied & Shankha sounded — step inside the celebration!'}
        </p>
        <button
          type="button"
          onClick={stepForward}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {completed ? 'Replay Welcome' : phase === 0 ? 'Touch the Toran' : phase === 1 ? 'Circle Aarti Thali' : 'Apply Tilak'}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. VARMALA · वरमाला — Playful Lift -> Priya Garlands -> Both Exchanged!   */
/* ========================================================================= */
function VarmalaStage({ lang }) {
  const [phase, setPhase] = useState(0); // 0 ready -> 1 lift -> 2 priya garlands -> 3 both exchanged!

  const advance = (e) => {
    const next = phase >= 3 ? 0 : phase + 1;
    setPhase(next);
    if (next === 1) {
      playDholBeat();
      toast('अरे वाह! Friends playfully lift Akash!');
    } else if (next === 2) {
      playTempleBell();
      toast('Priya loops her garland gracefully onto Akash!');
    } else if (next === 3) {
      playShehnaiPhrase();
      burstFromEvent(e);
      toast('वरमाला संपन्न · Both garlands exchanged amid flowers!');
    }
  };

  const priyaWon = phase >= 2;
  const bothDone = phase === 3;

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={advance}
        ariaLabel="Interactive Varmala garland exchange"
        badge={phase === 0 ? 'Ready' : phase === 1 ? '1 · Friends Lift!' : phase === 2 ? '2 · Priya Garlands' : '3 · Exchanged ✦'}
        pulse={bothDone ? 'varmala-done' : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="180" fill="#FFF3D8" />
          <path d="M22 180 V72 Q140 -10 258 72 V180" fill="#4B1018" stroke="#FFE299" strokeWidth="2.2" />
          <path d="M34 180 V78 Q140 6 246 78 V180" fill="none" stroke="#C84B2A" strokeWidth="6" strokeDasharray="6 6" opacity="0.7" />
          {[76, 108, 140, 172, 204].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={34 + Math.abs(i - 2) * 10} x2={x} y2={62 + (i % 2) * 10} stroke="#FFE299" strokeWidth="0.7" opacity="0.7" />
              <motion.circle
                cx={x}
                cy={64 + (i % 2) * 10}
                r="3.2"
                fill="#FFF7D6"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 1.5 + i * 0.2, repeat: Infinity }}
              />
            </g>
          ))}
          <motion.circle
            cx="140"
            cy="112"
            r="56"
            fill="#FFE299"
            animate={{ opacity: bothDone ? 0.36 : priyaWon ? 0.18 : 0.06, scale: bothDone ? 1.15 : 0.9 }}
            style={{ originX: '140px', originY: '112px' }}
          />

          {/* AKASH (full sherwani, safa & kalgi scaled harmoniously beside full-length Priya) */}
          <motion.g
            animate={{ y: phase === 1 ? -16 : 0, x: bothDone ? 8 : 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <g transform="translate(68, 56)">
              {/* Full-length ivory & gold Sherwani + Churidar hem */}
              <path d="M22 68 L22 110 H48 L48 68 Z" fill="#EFE0C6" stroke="#C59B38" strokeWidth="1" />
              <path d="M16 106 L28 106 Q32 106 32 110 H16 Z M40 106 L52 106 Q56 106 56 110 H40 Z" fill="#C59B38" />
              <path d="M12 102 C12 72 20 62 35 62 C50 62 58 72 58 102 Z" fill="#FFF5DE" stroke="#C59B38" strokeWidth="1.4" />
              {/* Vertical embroidered gold buttons */}
              {[68, 75, 82, 89].map((by) => (
                <circle key={by} cx="35" cy={by} r="1.2" fill="#C59B38" />
              ))}
              {/* Royal crimson & gold velvet dupatta stole */}
              <path d="M22 64 L50 100" stroke="#9E2D20" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M22 64 L50 100" stroke="#FFE299" strokeWidth="1" strokeDasharray="2 2.5" strokeLinecap="round" />
              <rect x="29" y="52" width="12" height="12" rx="3.5" fill="#E9B890" />
              <circle cx="35" cy="40" r="15" fill="#E9B890" stroke="#4B1018" strokeWidth="0.9" />
              <PunjabiPagdi cx={35} cy={30} scale={0.66} />
              <circle cx="30" cy="41" r="1.6" fill="#2B070B" />
              <circle cx="40" cy="41" r="1.6" fill="#2B070B" />
              <ellipse cx="26" cy="45" rx="2.4" ry="1.4" fill="#D94F30" opacity={bothDone ? 0.6 : 0.25} />
              <ellipse cx="44" cy="45" rx="2.4" ry="1.4" fill="#D94F30" opacity={bothDone ? 0.6 : 0.25} />
              <path d={phase >= 1 ? 'M30 47 Q35 52 40 47' : 'M31 47 Q35 49.5 39 47'} fill="none" stroke="#781117" strokeWidth="1.4" strokeLinecap="round" />
              {/* Garland draped on Akash's shoulders (step 2+) */}
              <motion.path
                d="M21 63 Q35 96 49 63"
                fill="none"
                stroke="#F29F18"
                strokeWidth="5.5"
                strokeDasharray="4.5 2.5"
                strokeLinecap="round"
                animate={{ opacity: priyaWon ? 1 : 0, scale: priyaWon ? 1 : 0.55 }}
                style={{ originX: '35px', originY: '63px' }}
              />
            </g>
          </motion.g>

          {/* Friends' cheering silhouettes & hands visibly lifting Akash on Step 1! */}
          <motion.g
            animate={{ opacity: phase === 1 ? 1 : 0, y: phase === 1 ? 0 : 20 }}
            transition={{ duration: 0.35 }}
            style={{ pointerEvents: 'none' }}
          >
            <path d="M74 156 L82 132 M132 156 L124 132" stroke="#E9B890" strokeWidth="6" strokeLinecap="round" />
            <circle cx="82" cy="131" r="4.2" fill="#E9B890" stroke="#4B1018" strokeWidth="0.6" />
            <circle cx="124" cy="131" r="4.2" fill="#E9B890" stroke="#4B1018" strokeWidth="0.6" />
            <circle cx="68" cy="166" r="10.5" fill="#9E2D20" stroke="#FFE299" strokeWidth="1" />
            <circle cx="136" cy="166" r="10.5" fill="#C84B2A" stroke="#FFE299" strokeWidth="1" />
            <path d="M58 164 Q68 152 78 164 Z" fill="#FFE299" opacity="0.85" />
            <path d="M126 164 Q136 152 146 164 Z" fill="#FFE299" opacity="0.85" />
          </motion.g>

          {/* PRIYA — FULL ROYAL BRIDAL LEHENGA LOOK */}
          <motion.g
            animate={{ x: bothDone ? -8 : priyaWon ? -3 : 0, y: priyaWon ? -2 : 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          >
            <BridalPriya
              x={178}
              y={121}
              scale={0.85}
              smiling={priyaWon}
              blush={bothDone ? 0.7 : 0.32}
              garland={bothDone}
            />
          </motion.g>

          {/* Golden eye-contact heart spark on step 3! */}
          {bothDone && (
            <motion.text
              x="140"
              y="98"
              textAnchor="middle"
              fill="#FFE299"
              fontSize="16"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0.9] }}
              transition={{ duration: 0.65 }}
            >
              ♥
            </motion.text>
          )}

          {/* Falling petals on exchange */}
          {bothDone &&
            [92, 118, 140, 162, 188].map((x, idx) => (
              <motion.ellipse
                key={x}
                cx={x}
                cy={40}
                rx="4"
                ry="2.3"
                fill={idx % 2 === 0 ? '#FFE299' : '#F29F18'}
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: 125, rotate: 240, opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, delay: idx * 0.14, repeat: Infinity }}
              />
            ))}
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['Ready', '1 · Lift!', '2 · Priya', '3 · Sealed']}
        current={phase}
        onJump={(idx) => {
          setPhase(idx);
          playTempleBell();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {lang === 'hi' ? 'जयमाला · खास पल' : 'Jaimala Moment'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          {bothDone ? 'Garlands Exchanged!' : 'Exchange of Garlands'}
        </h3>
        <p className="mx-auto mt-1 max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {phase === 0 && 'Tap to start the joyful Varmala — watch out for the classic friends lift!'}
          {phase === 1 && 'Friends lift Akash up with cheers! Tap next as Priya cleverly slips her garland on!'}
          {phase === 2 && 'Priya wins round one! One more tap as Akash drapes his garland over Priya!'}
          {bothDone && 'Both garlands exchanged beneath fairy lights amid cheering families & rose petals!'}
        </p>
        <button
          type="button"
          onClick={advance}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Heart className="h-3.5 w-3.5" />
          {bothDone ? 'Replay Varmala' : phase === 0 ? 'Lift Akash!' : phase === 1 ? 'Priya Garlands' : 'Exchange Both!'}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. JOOTA CHURAI · जूता चुराई — Flying Lifafa, Parting Silk Curtain & Glow */
/* ========================================================================= */
const JOOTA_BIDS = [
  { amt: 'Hidden', line: '“Shoes hidden behind the crimson silk curtain! Tap to open bidding at ₹11,001!”' },
  { amt: '₹11,001', line: '“Too low, Jiju! Saalis are holding firm — raise the shagun!”' },
  { amt: '₹21,001', line: '“Getting warmer… make it ₹51,001 & group selfies!”' },
  { amt: 'Deal!', line: '“Deal sealed! Embroidered Juttis revealed with laughter & blessings!”' },
];

function JootaStage({ lang }) {
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const bid = (e) => {
    if (busy) return;
    const next = (step + 1) % JOOTA_BIDS.length;
    setStep(next);
    setBusy(true);
    playCoinChime();
    if (next === 3) {
      playDholBeat();
      burstFromEvent(e);
      toast('जूता चुराई · Deal done! Golden Juttis returned!');
    } else if (next > 0) {
      toast(`Bid raised to ${JOOTA_BIDS[next].amt}!`);
    }
    timerRef.current = setTimeout(() => setBusy(false), 550);
  };

  const sealed = step === 3;
  const curtainOpen = step === 0 ? 0 : step === 1 ? 22 : step === 2 ? 46 : 96;

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={bid}
        ariaLabel="Playful Joota Churai shagun bidding game"
        badge={sealed ? 'Deal Sealed ✦' : `Step ${step}/3 · ${JOOTA_BIDS[step].amt}`}
        pulse={sealed ? 'joota-done' : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="140" fill="#FFF3D8" />
          <rect x="0" y="138" width="280" height="42" fill="#6E1A16" />
          <line x1="0" y1="138" x2="280" y2="138" stroke="#FFE299" strokeWidth="1.2" />

          {/* Golden spotlight cone shining on Juttis when revealed! */}
          <polygon
            points="96,12 184,12 222,140 58,140"
            fill="#FFE299"
            style={{ opacity: sealed ? 0.34 : 0.08, transition: 'opacity 500ms ease' }}
          />

          {/* Velvet cushion & gleaming Rajasthani golden Juttis */}
          <g transform="translate(88, 92)">
            <ellipse cx="52" cy="48" rx="54" ry="12" fill="#4B1018" stroke="#FFE299" strokeWidth="1.3" />
            <ellipse cx="52" cy="45" rx="46" ry="8" fill="#9E2D20" />
            <path d="M12 40 Q12 24 26 28 L42 32 Q54 32 58 20 Q60 36 46 42 H16 Q12 42 12 40 Z" fill="#FFE299" stroke="#4B1018" strokeWidth="1.2" />
            <circle cx="52" cy="24" r="2.2" fill="#C84B2A" />
            <circle cx="28" cy="35" r="1.4" fill="#9E2D20" />
            <circle cx="38" cy="36" r="1.4" fill="#9E2D20" />
            <path d="M46 44 Q46 28 60 32 L76 36 Q88 36 92 24 Q94 40 80 46 H50 Q46 46 46 44 Z" fill="#F29F18" stroke="#4B1018" strokeWidth="1.2" />
            <circle cx="86" cy="28" r="2.2" fill="#C84B2A" />
            <circle cx="62" cy="39" r="1.4" fill="#9E2D20" />
            <circle cx="72" cy="40" r="1.4" fill="#9E2D20" />
          </g>

          {/* Silk Curtains sliding open progressively */}
          <g style={{ transform: `translateX(${-curtainOpen}px)`, transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <rect x="0" y="12" width="141" height="130" fill="#8E1C1A" stroke="#FFE299" strokeWidth="1" />
            <line x1="36" y1="12" x2="36" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
            <line x1="76" y1="12" x2="76" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
            <line x1="116" y1="12" x2="116" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
          </g>
          <g style={{ transform: `translateX(${curtainOpen}px)`, transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <rect x="139" y="12" width="141" height="130" fill="#8E1C1A" stroke="#FFE299" strokeWidth="1" />
            <line x1="168" y1="12" x2="168" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
            <line x1="208" y1="12" x2="208" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
            <line x1="248" y1="12" x2="248" y2="142" stroke="#4B1018" strokeWidth="2" opacity="0.35" />
          </g>

          <rect x="0" y="6" width="280" height="8" fill="#C59B38" stroke="#4B1018" strokeWidth="0.8" />

          {/* Shagun Lifafa Envelope flying in cleanly */}
          {step > 0 && (
            <motion.g
              key={step}
              initial={{ x: -90, y: 18, opacity: 0, rotate: -12 }}
              animate={{ x: 0, y: 0, opacity: 1, rotate: sealed ? 0 : -3 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            >
              <g transform="translate(106, 36)">
                <rect x="0" y="0" width="68" height="42" rx="4" fill="#FFF5DE" stroke="#C59B38" strokeWidth="1.8" />
                <path d="M0 0 L34 22 L68 0" fill="#FFE299" stroke="#C59B38" strokeWidth="1" />
                <circle cx="34" cy="22" r="9" fill="#9E2D20" stroke="#FFE299" strokeWidth="1" />
                <text x="34" y="26" textAnchor="middle" fill="#FFE299" fontSize="10" fontWeight="700">₹</text>
                <text x="34" y="38" textAnchor="middle" fill="#4B1018" fontSize="7.5" fontWeight="700">
                  {JOOTA_BIDS[step].amt}
                </text>
              </g>
            </motion.g>
          )}
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['Hidden', '₹11k', '₹21k', 'Deal!']}
        current={step}
        onJump={(idx) => {
          setStep(idx);
          playCoinChime();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {lang === 'hi' ? 'मज़ेदार रस्म · शगुन' : 'Playful Family Tradition'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          Joota Churai
        </h3>
        <p className="mx-auto mt-1 max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {JOOTA_BIDS[step].line}
        </p>
        <button
          type="button"
          onClick={bid}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Gift className="h-3.5 w-3.5" />
          {sealed ? 'Replay Negotiation' : 'Slide Higher Shagun Lifafa'}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. SAAT PHERAS · सात फेरे — 7 Elliptical Laps + Gathbandhan + Agni Glow   */
/* ========================================================================= */
const SEVEN_VOWS = [
  { n: 1, sa: 'प्रथम वचन', lead: 'Akash leads', en: 'Nourishment & care for each other always' },
  { n: 2, sa: 'द्वितीय वचन', lead: 'Akash leads', en: 'Shared strength, courage & mutual respect' },
  { n: 3, sa: 'तृतीय वचन', lead: 'Akash leads', en: 'Prosperity, wisdom & mindful living' },
  { n: 4, sa: 'चतुर्थ वचन', lead: 'Akash leads', en: 'Deep love & harmony between both families' },
  { n: 5, sa: 'पंचम वचन', lead: 'Priya leads', en: 'Joy, gratitude & celebrating every blessing' },
  { n: 6, sa: 'षष्ठ वचन', lead: 'Priya leads', en: 'Good health & walking together in all seasons' },
  { n: 7, sa: 'सप्तम वचन', lead: 'Priya leads', en: 'Eternal friendship & unwavering partnership' },
];

function PherasStage({ lang }) {
  const [phera, setPhera] = useState(0);

  const walk = (e) => {
    const next = phera >= 7 ? 1 : phera + 1;
    setPhera(next);
    if (next === 7) {
      playRealShankha();
      burstFromEvent(e);
      toast('शुभ विवाह संपन्न · Seven sacred vows complete!');
    } else {
      playTempleBell();
    }
  };

  const cx = 140;
  const cy = 98;
  const rx = 74;
  const ry = 36;
  const visualAngle = -Math.PI / 2 + phera * ((Math.PI * 2) / 7);
  const bridePos = {
    x: cx + Math.cos(visualAngle - 0.24) * rx,
    y: cy + Math.sin(visualAngle - 0.24) * ry,
  };
  const groomPos = {
    x: cx + Math.cos(visualAngle + 0.24) * rx,
    y: cy + Math.sin(visualAngle + 0.24) * ry,
  };
  const activeVow = phera > 0 ? SEVEN_VOWS[phera - 1] : null;
  const done = phera === 7;

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={walk}
        ariaLabel="Walk the seven sacred pheras around Agni"
        badge={phera === 0 ? 'Sacred Agni · 0/7' : `${phera}/7 · ${activeVow.lead}`}
        pulse={done ? 'pheras-complete' : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="180" fill="#FFF3D8" />
          {[
            [24, 18],
            [244, 18],
          ].map(([x, y]) => (
            <rect key={x} x={x} y={y} width="12" height="148" fill="#9E2D20" stroke="#FFE299" strokeWidth="1" />
          ))}
          <path d="M24 22 Q140 46 256 22" fill="none" stroke="#F29F18" strokeWidth="5" strokeDasharray="5 4" />

          {/* Glowing lotus aura blooming underneath on 7/7 */}
          <circle
            cx={cx}
            cy={cy}
            r={done ? 58 : 0}
            fill="#FFE299"
            style={{ opacity: done ? 0.34 : 0, transition: 'all 600ms ease' }}
          />

          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#C59B38" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />

          {SEVEN_VOWS.map((v, idx) => {
            const a = -Math.PI / 2 + (idx + 1) * ((Math.PI * 2) / 7);
            const sx = cx + Math.cos(a) * rx;
            const sy = cy + Math.sin(a) * ry;
            const lit = v.n <= phera;
            return (
              <g key={v.n}>
                <circle cx={sx} cy={sy} r={lit ? 7.2 : 4.5} fill={lit ? '#FFE299' : '#FFFBF0'} stroke="#9E2D20" strokeWidth="1.1" />
                {lit && (
                  <text x={sx} y={sy + 2.8} textAnchor="middle" fill="#4B1018" fontSize="7" fontWeight="700">
                    {v.n}
                  </text>
                )}
              </g>
            );
          })}

          <ellipse cx={cx} cy={cy + 8} rx="28" ry="12" fill="#9E2D20" stroke="#FFE299" strokeWidth="1.2" />
          <ellipse cx={cx} cy={cy + 5} rx="20" ry="7" fill="#4B1018" />
          <motion.path
            d={`M${cx} ${cy - 30} Q${cx + 15} ${cy - 10} ${cx + 10} ${cy + 4} Q${cx} ${cy + 10} ${cx - 10} ${cy + 4} Q${cx - 15} ${cy - 10} ${cx} ${cy - 30} Z`}
            fill="#F29F18"
            animate={{ scaleY: [1, 1.15 + phera * 0.025, 0.96, 1] }}
            transition={{ duration: 0.72, repeat: Infinity }}
            style={{ originX: `${cx}px`, originY: `${cy + 6}px` }}
          />
          <motion.path
            d={`M${cx} ${cy - 20} Q${cx + 8} ${cy - 6} ${cx + 5} ${cy + 4} Q${cx} ${cy + 7} ${cx - 5} ${cy + 4} Q${cx - 8} ${cy - 6} ${cx} ${cy - 20} Z`}
            fill="#FFF7D6"
            animate={{ scaleY: [1, 1.2, 0.94, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            style={{ originX: `${cx}px`, originY: `${cy + 6}px` }}
          />

          {[cx - 10, cx + 2, cx + 12].map((fx, i) => (
            <motion.circle
              key={fx}
              cx={fx}
              cy={cy - 14}
              r="1.8"
              fill="#FFE299"
              animate={{ y: [0, -26 - i * 4], opacity: [0.9, 0] }}
              transition={{ duration: 1.4, delay: i * 0.3, repeat: Infinity }}
            />
          ))}

          <line
            x1={bridePos.x}
            y1={bridePos.y}
            x2={groomPos.x}
            y2={groomPos.y}
            stroke="#C84B2A"
            strokeWidth="2.8"
            strokeDasharray="3 2"
            style={{ transition: 'all 560ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          <g style={{ transform: `translate(${bridePos.x}px, ${bridePos.y}px)`, transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <circle cx="0" cy="0" r="11.5" fill="#9E211D" stroke="#FFE299" strokeWidth="1.8" />
            <path d="M-8 3 Q0 9 8 3" fill="none" stroke="#FFE299" strokeWidth="1.3" strokeDasharray="1.8 1.5" />
            <circle cx="0" cy="-1.5" r="4" fill="#F0C4A0" />
            <path d="M-5 -4 Q0 -10 5 -4" fill="#7A131A" stroke="#FFE299" strokeWidth="1.3" />
            <circle cx="0" cy="-5.2" r="1.2" fill="#FFE299" />
            <circle cx="0" cy="-3.2" r="0.7" fill="#9E1420" />
          </g>

          <g style={{ transform: `translate(${groomPos.x}px, ${groomPos.y}px)`, transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <circle cx="0" cy="0" r="11" fill="#FFF5DE" stroke="#9E2D20" strokeWidth="1.8" />
            <circle cx="0" cy="-1.5" r="4" fill="#E9B890" />
            <PunjabiPagdi cx={0} cy={-4} scale={0.21} />
            <circle cx="0" cy="4.5" r="2" fill="#C84B2A" />
          </g>
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['1', '2', '3', '4', '5', '6', '7']}
        current={Math.max(0, phera - 1)}
        onJump={(idx) => {
          setPhera(idx + 1);
          playTempleBell();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {activeVow ? `${activeVow.sa} · ${phera} / 7` : 'Sacred Agni · 0 / 7'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          Saat Pheras
        </h3>
        <p className="mx-auto mt-1 min-h-[2.8rem] max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {activeVow
            ? `“${activeVow.en}.”`
            : 'Tap to walk Priya & Akash step-by-step around the sacred fire tied in their Gathbandhan knot.'}
        </p>
        <button
          type="button"
          onClick={walk}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Flame className="h-3.5 w-3.5" />
          {done ? 'Walk Again (1/7)' : `Take Phera ${phera + 1} of 7`}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. VIDAAI · विदाई — Rice Toss -> Blessings Shower -> Vintage Car Cruise   */
/* ========================================================================= */
function VidaaiStage({ lang }) {
  const [phase, setPhase] = useState(0); // 0 farewell -> 1 rice toss -> 2 blessings -> 3 departing car

  const advance = (e) => {
    const next = phase >= 3 ? 0 : phase + 1;
    setPhase(next);
    if (next === 1) {
      playTempleBell();
      toast('लाजा होम · Puffed rice tossed backward for abundance!');
    } else if (next === 2) {
      playTempleBell();
      burstFromEvent(e);
      toast('आशीर्वाद · Family showers flowers & blessings!');
    } else if (next === 3) {
      playShehnaiPhrase();
      burstFromEvent(e);
      toast('विदाई · Sending Priya & Akash into forever!');
    }
  };

  return (
    <div className="space-y-3">
      <TheaterFrame
        onClick={advance}
        ariaLabel="Interactive Vidaai farewell and rice toss blessing"
        badge={phase === 0 ? 'Farewell' : phase === 1 ? '1 · Rice Toss' : phase === 2 ? '2 · Blessings' : '3 · Departure ✦'}
        pulse={phase === 3 ? 'vidaai-done' : null}
      >
        <svg viewBox="0 0 280 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect x="0" y="0" width="280" height="140" fill="#4B1018" />
          <rect x="0" y="140" width="280" height="40" fill="#9E2D20" />
          <line x1="0" y1="140" x2="280" y2="140" stroke="#FFE299" strokeWidth="1.2" />

          {[42, 140, 238].map((lx, i) => (
            <motion.g key={lx} animate={{ y: [0, -6, 0] }} transition={{ duration: 4 + i, repeat: Infinity }}>
              <circle cx={lx} cy={38 + (i === 1 ? -10 : 0)} r="13" fill="#FFE299" opacity={phase >= 2 ? 0.3 : 0.16} />
              <rect x={lx - 4} y={32 + (i === 1 ? -10 : 0)} width="8" height="11" rx="3" fill="#FFE299" opacity="0.92" />
            </motion.g>
          ))}

          <g transform="translate(26, 98)">
            <path d="M0 42 V10 Q18 -4 36 10 V42 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1" />
            <path d="M18 32 Q36 42 54 32" fill="none" stroke="#F0C4A0" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M22 30 Q36 37 50 30" fill="#FFFBF0" opacity={phase >= 1 ? 0.95 : 0.2} />
          </g>

          {/* Puffed rice grains arching backward */}
          {(phase === 1 || phase === 2) &&
            Array.from({ length: 12 }).map((_, i) => (
              <motion.ellipse
                key={`${phase}-${i}`}
                cx={120}
                cy={90}
                rx="2.6"
                ry="1.7"
                fill="#FFFBF0"
                stroke="#FFE299"
                strokeWidth="0.5"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: -34 - (i % 5) * 12, y: [-12 - (i % 3) * 12, 34], opacity: [1, 1, 0] }}
                transition={{ duration: 1.05, delay: i * 0.06, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.6 }}
              />
            ))}

          {/* Flower shower during phase 2 */}
          {phase === 2 &&
            [86, 118, 148, 180, 212].map((fx, idx) => (
              <motion.ellipse
                key={fx}
                cx={fx}
                cy={24}
                rx="4"
                ry="2.2"
                fill={idx % 2 === 0 ? '#FFE299' : '#F29F18'}
                animate={{ y: [0, 118], rotate: [0, 220], opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, delay: idx * 0.16, repeat: Infinity }}
              />
            ))}

          {phase < 3 ? (
            <BridalPriya
              x={148}
              y={90}
              scale={0.78}
              smiling={phase >= 2}
              blush={phase >= 1 ? 0.55 : 0.3}
              garland={true}
              tossArm={phase >= 1}
            />
          ) : (
            <motion.g initial={{ x: -30 }} animate={{ x: 56 }} transition={{ duration: 1.6, ease: EASE }}>
              <g transform="translate(86, 90)">
                <path d="M10 42 H88 L82 22 H24 Z" fill="#C84B2A" stroke="#FFE299" strokeWidth="1.4" />
                <path d="M26 22 Q44 6 66 22" fill="#FFE299" fillOpacity="0.34" stroke="#FFE299" strokeWidth="1.2" />
                <path d="M12 24 Q22 32 32 24" fill="none" stroke="#F29F18" strokeWidth="2.4" strokeDasharray="3 2" />
                {/* Spoked spinning wheels on the road horizon y=140 */}
                {[24, 72].map((wx) => (
                  <g key={wx}>
                    <circle cx={wx} cy="46" r="8" fill="#2B070B" stroke="#FFE299" strokeWidth="1.8" />
                    <motion.g
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                      style={{ originX: `${wx}px`, originY: '46px' }}
                    >
                      <line x1={wx - 6} y1="46" x2={wx + 6} y2="46" stroke="#FFE299" strokeWidth="1" />
                      <line x1={wx} y1="40" x2={wx} y2="52" stroke="#FFE299" strokeWidth="1" />
                    </motion.g>
                  </g>
                ))}
                {/* Beaming headlight glow */}
                <polygon points="88,28 118,22 118,44 88,38" fill="#FFE299" opacity="0.28" />
                {[0, 1, 2].map((h) => (
                  <motion.text
                    key={h}
                    x={-8 - h * 14}
                    y={22 - h * 5}
                    fill="#FFE299"
                    fontSize="11"
                    animate={{ y: [22 - h * 5, 4 - h * 5], opacity: [0.95, 0] }}
                    transition={{ duration: 1.4, delay: h * 0.25, repeat: Infinity }}
                  >
                    ♥
                  </motion.text>
                ))}
              </g>
            </motion.g>
          )}
        </svg>
      </TheaterFrame>

      <StepTimeline
        labels={['Farewell', '1 · Rice', '2 · Bless', '3 · Drive']}
        current={phase}
        onJump={(idx) => {
          setPhase(idx);
          playTempleBell();
        }}
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
          {lang === 'hi' ? 'विदाई · आशीर्वाद' : 'Blessings & New Beginnings'}
        </p>
        <h3 className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
          {phase === 3 ? 'A Joyful New Chapter!' : 'Vidaai'}
        </h3>
        <p className="mx-auto mt-1 max-w-sm font-serif text-base italic text-[#FFF5DE]/90">
          {phase === 0 && 'Tap to witness Priya toss puffed rice backward to wish endless abundance upon her home.'}
          {phase === 1 && 'Puffed rice arches into loving family hands — tap next to shower flowers & blessings!'}
          {phase === 2 && 'Lanterns glow bright as petals rain softly — one last tap for their royal send-off!'}
          {phase === 3 && 'With full hearts, golden lanterns & endless blessings, Priya & Akash cruise into forever!'}
        </p>
        <button
          type="button"
          onClick={advance}
          className="btn-patrika-gold mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.18em]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {phase === 3 ? 'Replay Vidaai' : phase === 0 ? 'Toss Puffed Rice' : phase === 1 ? 'Shower Blessings' : 'Send Them Off!'}
        </button>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* MAIN EXPORT                                                               */
/* ========================================================================= */
const TABS = [
  { id: 'baraat', label: 'Baraat', hi: 'बारात' },
  { id: 'toran', label: 'Gate Entry', hi: 'तोरण' },
  { id: 'varmala', label: 'Varmala', hi: 'वरमाला' },
  { id: 'joota', label: 'Joota Churai', hi: 'जूता चुराई' },
  { id: 'pheras', label: '7 Pheras', hi: 'सात फेरे' },
  { id: 'vidaai', label: 'Vidaai', hi: 'विदाई' },
];

export default function ShaadiMomentsInteractive({ lang = 'en' }) {
  const [tab, setTab] = useState('baraat');

  return (
    <section id="moments" className="bg-wine-band px-4 py-16 text-center sm:px-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFE299]">
        {lang === 'hi' ? 'विवाह की जीवंत झलकियाँ' : 'Interactive Ceremony Moments'}
      </p>
      <h2 className="font-yatra mt-2 text-3xl text-[#FFF5DE]">
        {lang === 'hi' ? <span className="font-hindi">समारोह के खास पल</span> : 'Experience Every Ritual'}
      </h2>
      <p className="mx-auto mt-1.5 max-w-sm font-serif text-base italic text-[#FFE299]/88">
        Tap any ritual below to step through it — real sounds &amp; petals play right in the moment.
      </p>

      {/* Spring-Sliding Ritual Tab Bar */}
      <div
        role="tablist"
        aria-label="Interactive ceremony rituals"
        className="mx-auto mt-7 grid max-w-[450px] grid-cols-3 gap-1.5 rounded-2xl border border-[#FFE299]/35 bg-[#2B070B]/70 p-1.5"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(t.id);
                playTempleBell();
              }}
              className={`relative min-h-[38px] rounded-xl px-2 text-[10px] font-bold tracking-[0.06em] transition-colors ${
                active ? 'text-[#4B1018]' : 'text-[#FFF5DE]/85 hover:text-[#FFE299]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="shaadiRitualPill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#FFEAA8] to-[#F2C45A] shadow"
                />
              )}
              <span className="relative z-10">
                {lang === 'hi' ? <span className="font-hindi">{t.hi}</span> : t.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Realistic Animated Stage Card */}
      <div className="arch-patrika mx-auto mt-5 max-w-[450px] overflow-hidden rounded-2xl px-4 pb-6 pt-5 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {tab === 'baraat' && <BaraatStage lang={lang} />}
            {tab === 'toran' && <ToranStage lang={lang} />}
            {tab === 'varmala' && <VarmalaStage lang={lang} />}
            {tab === 'joota' && <JootaStage lang={lang} />}
            {tab === 'pheras' && <PherasStage lang={lang} />}
            {tab === 'vidaai' && <VidaaiStage lang={lang} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
