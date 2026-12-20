import { useEffect, useId, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';
import { GUEST } from '../utils/guest';

const EASE = [0.22, 1, 0.36, 1];
const TAP_SLOP = 6;
const DRAG_MAX_DEG = 72;
const OPEN_DEG = 108;
const COMMIT_PROGRESS = 0.35;
const COMMIT_VELOCITY = 0.5;

const vibrate = (pattern) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* unsupported on some browsers */
  }
};

function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={`pointer-events-none absolute h-8 w-8 text-[#C59B38] ${className}`} fill="none" aria-hidden="true">
      <path d="M2 38 V14 Q2 2 14 2 H38" stroke="currentColor" strokeWidth="0.95" />
      <path d="M7 38 V17 Q7 7 17 7 H38" stroke="currentColor" strokeWidth="0.55" opacity="0.7" />
      <path d="M12 12 Q18 10 20 4 Q22 10 28 12 Q22 14 20 20 Q18 14 12 12 Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/* One carved wine & terracotta lacquered door leaf with gold jali lattice & brass ring handle */
function LacquerDoorLeaf({ side, patternId, rotateY }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      style={{
        rotateY,
        transformOrigin: isLeft ? 'left center' : 'right center',
        backfaceVisibility: 'hidden',
        background: isLeft
          ? 'linear-gradient(90deg, #4B1018 0%, #6E1B1B 24%, #9E2D20 60%, #B43824 88%, #541218 100%)'
          : 'linear-gradient(270deg, #4B1018 0%, #6E1B1B 24%, #9E2D20 60%, #B43824 88%, #541218 100%)',
      }}
      className={`absolute inset-y-0 ${isLeft ? 'left-0' : 'right-0'} w-1/2 overflow-hidden`}
    >
      {/* Delicate gold jali lattice */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Upper carved inset panel — double gold hairlines + lotus motif */}
      <div className={`absolute top-[30%] h-[28%] ${isLeft ? 'left-3 right-4' : 'left-4 right-3'} border border-[#FFE299]/70 shadow-[inset_0_2px_6px_rgba(0,0,0,0.4)]`}>
        <div className="absolute inset-1.5 border border-[#FFE299]/35" />
        <svg viewBox="0 0 40 40" className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-[#FFE299]/80" fill="none" aria-hidden="true">
          <path d="M20 4 Q26 14 20 20 Q14 14 20 4 Z M20 36 Q26 26 20 20 Q14 26 20 36 Z M4 20 Q14 14 20 20 Q14 26 4 20 Z M36 20 Q26 14 20 20 Q26 26 36 20 Z" stroke="currentColor" strokeWidth="1" />
          <circle cx="20" cy="20" r="2.2" fill="currentColor" />
        </svg>
      </div>

      {/* Lower carved inset panel — double gold hairlines */}
      <div className={`absolute bottom-3 top-[63%] ${isLeft ? 'left-3 right-4' : 'left-4 right-3'} border border-[#FFE299]/70 shadow-[inset_0_2px_6px_rgba(0,0,0,0.4)]`}>
        <div className="absolute inset-1.5 border border-[#FFE299]/35" />
      </div>

      {/* Tiny antique brass ring handle near the seam */}
      <div className={`absolute top-[60%] ${isLeft ? 'right-1.5' : 'left-1.5'} flex flex-col items-center`}>
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFE299] shadow-[0_0_5px_rgba(255,226,153,0.8)]" />
        <span className="-mt-0.5 h-4 w-4 rounded-full border-[1.5px] border-[#FFE299] shadow-[0_1px_2px_rgba(0,0,0,0.55)]" />
      </div>

      {/* Subtle lacquer sheen + solid bevelled gold wood-thickness edge */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/28" />
      <div
        className={`pointer-events-none absolute inset-y-0 ${isLeft ? 'right-0' : 'left-0'} w-[3px] bg-gradient-to-b from-[#FFE299]/75 via-[#C59B38] to-[#8F6118]`}
      />
    </motion.div>
  );
}

/**
 * Heirloom Arched Palace-Emerald Doors inside a Cream Deckle Folio.
 * Swipe apart or tap to swing open and start kudmayi.mp3.
 */
export default function HaveliDoorsGate({ onOpen }) {
  const [opening, setOpening] = useState(false);
  const doorRef = useRef(null);
  const entered = useRef(false);
  const patternId = `jali-pa-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const angle = useMotionValue(0);
  const leftRotate = useTransform(angle, (a) => -a);
  const seamOpacity = useTransform(angle, [0, DRAG_MAX_DEG, OPEN_DEG], [0.8, 1, 0]);
  const seamGlow = useTransform(
    angle,
    [0, DRAG_MAX_DEG],
    ['0 0 10px 3px rgba(255,226,153,0.55)', '0 0 34px 14px rgba(255,236,178,0.95)']
  );
  const sealScale = useTransform(angle, [0, DRAG_MAX_DEG], [1, 1.14]);
  const sealFade = useTransform(angle, [0, DRAG_MAX_DEG * 0.45, DRAG_MAX_DEG], [1, 0.15, 0]);
  const namesOpacity = useTransform(angle, [0, DRAG_MAX_DEG], [0.45, 1]);

  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [coarse] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    doorRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const finish = () => {
    if (entered.current) return;
    entered.current = true;
    onOpen();
  };

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    try { soundEngine.beginCelebration(); } catch { /* ignore */ }
    vibrate([12, 40, 18]);
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      })
    );
    animate(angle, OPEN_DEG, { type: 'spring', stiffness: 90, damping: 17, mass: 1 });
    setTimeout(finish, 2350);
  };

  const onPointerDown = (e) => {
    suppressClick.current = false;
    if (opening || (e.pointerType === 'mouse' && e.button !== 0)) return;
    angle.stop();
    drag.current = {
      id: e.pointerId,
      x0: e.clientX,
      width: e.currentTarget.getBoundingClientRect().width,
      dragging: false,
      crossed: false,
      samples: [{ x: e.clientX, t: e.timeStamp }],
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.dragging) {
      if (Math.abs(dx) < TAP_SLOP) return;
      d.dragging = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    const p = Math.min(1, Math.abs(dx) / (d.width * 0.6));
    angle.set(p * DRAG_MAX_DEG);
    if (!d.crossed && p > COMMIT_PROGRESS) {
      d.crossed = true;
      vibrate(8);
    } else if (d.crossed && p < COMMIT_PROGRESS) {
      d.crossed = false;
    }
    d.samples.push({ x: e.clientX, t: e.timeStamp });
    if (d.samples.length > 6) d.samples.shift();
  };

  const springBack = () => animate(angle, 0, { type: 'spring', stiffness: 260, damping: 22 });

  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || !d.dragging) return;
    suppressClick.current = true;
    const p = Math.min(1, Math.abs(e.clientX - d.x0) / (d.width * 0.6));
    const recent = d.samples.filter((smp) => e.timeStamp - smp.t < 100);
    const first = recent[0] || d.samples[0];
    const dt = Math.max(1, e.timeStamp - first.t);
    const velocity = (Math.abs(e.clientX - d.x0) - Math.abs(first.x - d.x0)) / dt;
    if (p > COMMIT_PROGRESS || velocity > COMMIT_VELOCITY) {
      handleOpen();
    } else {
      springBack();
    }
  };

  const onPointerCancel = () => {
    if (drag.current?.dragging) springBack();
    drag.current = null;
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    handleOpen();
  };

  const hasGuest = !!GUEST.name;
  const hint = coarse ? 'Swipe the doors apart' : 'Tap or part the doors to enter';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={hasGuest ? `Wedding invitation for ${GUEST.name}` : 'Wedding invitation'}
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.035 : 1 }}
      transition={{ duration: 0.75, delay: opening ? 1.4 : 0, ease: EASE }}
      onAnimationComplete={() => {
        if (opening) finish();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 45%, #A63B1E 0%, #5B1416 52%, #2B070B 100%)',
      }}
    >
      {/* Giant rotating butter-gold mandala */}
      <motion.svg
        viewBox="0 0 240 240"
        style={{ width: 'min(150vw, 820px)', height: 'min(150vw, 820px)' }}
        className="pointer-events-none absolute text-[#FFE299] opacity-[0.16]"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="120" cy="120" r="116" strokeDasharray="1 3" />
        <circle cx="120" cy="120" r="108" strokeDasharray="4 4" />
        <circle cx="120" cy="120" r="84" />
        <circle cx="120" cy="120" r="58" strokeDasharray="2 5" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={`a${i}`} d="M120 22 Q132 52 120 82 Q108 52 120 22 Z" transform={`rotate(${i * 22.5} 120 120)`} />
        ))}
        {Array.from({ length: 32 }).map((_, i) => (
          <circle key={`d${i}`} cx="120" cy="8" r="1.4" fill="currentColor" stroke="none" transform={`rotate(${i * 11.25} 120 120)`} />
        ))}
      </motion.svg>

      {/* Warm cream deckle folio card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="relative z-10 flex max-h-[92dvh] w-[min(90vw,26.5rem)] flex-col items-center overflow-y-auto rounded-[4px] bg-[#FFF7E6] px-5 pb-7 pt-7 text-center text-[#4B1018] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] sm:px-9 sm:pb-10 sm:pt-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 10%, rgba(200,75,42,0.08), transparent 50%), radial-gradient(circle at 80% 95%, rgba(75,16,24,0.07), transparent 50%)',
        }}
      >
        {/* Double gold & terracotta hairline frame */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-[#C59B38]/75" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-[13px] border border-[#C84B2A]/25" />
        <CornerFlourish className="left-3 top-3" />
        <CornerFlourish className="right-3 top-3 rotate-90" />
        <CornerFlourish className="bottom-3 left-3 -rotate-90" />
        <CornerFlourish className="bottom-3 right-3 rotate-180" />

        {hasGuest ? (
          <>
            <p className="line-clamp-2 max-w-full break-words px-2 font-yatra text-2xl leading-tight text-[#9B2D16]">
              Dearest {GUEST.name}
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#7B5E28]">
              You are invited to the wedding of
            </p>
          </>
        ) : (
          <>
            <p className="mb-1 font-hindi text-sm font-semibold text-[#C84B2A]">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#7B5E28]">
              The Wedding Celebration Of
            </p>
          </>
        )}

        <div aria-hidden="true" className="mt-3 flex items-center gap-2 text-[#C59B38]">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C59B38]" />
          <span className="text-[10px]">✦</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C59B38]" />
        </div>

        {/* Interactive arched twin emerald doors */}
        <button
          ref={doorRef}
          onClick={onClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          aria-label="Open the wedding invitation doors"
          className="group relative mb-5 mt-4 block aspect-[3/4] w-[min(64vw,15.5rem)] select-none rounded-t-full p-[5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B38] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF7E6] sm:mb-6 sm:mt-5 sm:aspect-[5/6] sm:w-[min(70vw,17.2rem)]"
          style={{
            background: 'linear-gradient(160deg, #F4D88B 0%, #C59B38 35%, #8F6D22 65%, #F4D88B 100%)',
            touchAction: 'none',
            WebkitTouchCallout: 'none',
          }}
        >
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
                <path
                  d="M8 0 Q11 5 16 8 Q11 11 8 16 Q5 11 0 8 Q5 5 8 0 Z"
                  fill="none"
                  stroke="#FFE299"
                  strokeWidth="0.6"
                  opacity="0.34"
                />
                <circle cx="8" cy="8" r="1" fill="#FFE299" opacity="0.36" />
              </pattern>
            </defs>
          </svg>

          <div
            className="relative h-full w-full overflow-hidden rounded-t-full bg-[#FFF5DE]"
            style={{ perspective: '900px' }}
          >
            {/* Warm sunlit sanctuary revealed behind the emerald doors */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, #FFFBF2 0%, #F7E2B6 45%, #DFB768 82%, #C84B2A 100%)',
              }}
            />

            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: opening ? 1 : 0, scale: opening ? 1.35 : 0.65 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,248,230,0.95) 0%, rgba(255,226,153,0.45) 45%, transparent 72%)' }}
            />

            <motion.div
              initial={false}
              animate={{
                y: opening ? 0 : 10,
                scale: opening ? 1.03 : 0.92,
                ...(opening ? { opacity: 1 } : {}),
              }}
              style={opening ? undefined : { opacity: namesOpacity }}
              transition={{ duration: 0.9, delay: opening ? 0.1 : 0, ease: EASE }}
              className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
            >
              <p className="font-hindi text-xs font-semibold text-[#C84B2A]">शुभ विवाह</p>
              <span className="font-yatra mt-1 text-[2rem] leading-[1.02] text-[#4B1018] sm:text-[2.25rem]">
                {WEDDING_DATA.couple.bride}
                <br />
                <span className="font-serif text-xl italic text-[#C84B2A]">&amp;</span>
                <br />
                {WEDDING_DATA.couple.groom}
              </span>
              <span className="mt-2.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#7B5E28]">
                {WEDDING_DATA.couple.dateRange}
              </span>
              {hasGuest && (
                <span className="mt-1 font-serif text-xs italic text-[#4B1018]">
                  Welcome, {GUEST.name}
                </span>
              )}
            </motion.div>

            {/* Warm golden seam light */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: seamOpacity, boxShadow: seamGlow }}
              className="absolute inset-y-0 left-1/2 z-[5] w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFE9A8] to-transparent"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-[3px] -translate-x-1/2 opacity-0 shadow-[0_0_18px_6px_rgba(255,225,150,0.85)] transition-opacity duration-500 ${
                opening ? '' : 'group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            />

            <LacquerDoorLeaf side="left" patternId={patternId} rotateY={leftRotate} />
            <LacquerDoorLeaf side="right" patternId={patternId} rotateY={angle} />

            {/* Delicate hanging gold micro-toran festoon crowning the arch */}
            <svg
              viewBox="0 0 220 44"
              className="pointer-events-none absolute inset-x-0 top-0 z-[6] w-full opacity-90"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 18 Q55 38 110 20 Q165 38 220 18" stroke="#FFE299" strokeWidth="1.2" />
              {[28, 56, 84, 110, 136, 164, 192].map((x, idx) => (
                <circle key={x} cx={x} cy={idx % 2 === 0 ? 28 : 24} r="3.4" fill={idx % 2 === 0 ? '#FFE299' : '#F29F18'} stroke="#4B1018" strokeWidth="0.7" />
              ))}
            </svg>

            {/* Arch keystone shadow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-t-full shadow-[inset_0_6px_14px_rgba(0,0,0,0.38)]" />
          </div>

          {/* Embossed Terracotta & Gold Monogram Seal */}
          <motion.div
            style={{ scale: sealScale, opacity: sealFade }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <motion.div
              initial={false}
              animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.3 : 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="foil-sweep relative flex h-[4.7rem] w-[4.7rem] items-center justify-center overflow-hidden rounded-full shadow-[0_8px_22px_rgba(20,10,8,0.62)] transition-transform duration-300 group-hover:scale-105"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #FFF0B8 0%, #D9A234 52%, #8F6118 100%)',
              }}
            >
              <span className="absolute inset-1 rounded-full border border-[#4B1018]/45" />
              <span className="absolute inset-[7px] rounded-full border border-dashed border-[#4B1018]/35" />
              <span className="font-yatra text-[17px] tracking-[0.06em] text-[#4B1018]">
                P·A
              </span>
            </motion.div>
          </motion.div>
        </button>

        <motion.p
          animate={opening ? { opacity: 1 } : { opacity: [0.75, 1, 0.75] }}
          transition={opening ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#9B2D16]"
        >
          {hint}
        </motion.p>
        <p className="mt-1.5 font-serif text-base italic text-[#5E4A40]">
          {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.couple.city}
        </p>
      </motion.div>
    </motion.div>
  );
}
