import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { playTempleBell } from './ShaadiMomentsInteractive';

const HEARTS = [
  { id: 'day', label: 'Day', hi: 'दिन', value: '11', sub: 'Thursday' },
  { id: 'month', label: 'Month', hi: 'माह', value: 'FEB', sub: 'February' },
  { id: 'year', label: 'Year', hi: 'वर्ष', value: '2027', sub: '8:00 PM' },
];

function drawHeartPath(ctx, w, h) {
  const s = Math.min(w, h) / 100;
  ctx.beginPath();
  ctx.moveTo(50 * s, 88 * s);
  ctx.bezierCurveTo(18 * s, 66 * s, 5 * s, 45 * s, 5 * s, 27 * s);
  ctx.bezierCurveTo(5 * s, 12 * s, 17 * s, 4 * s, 30 * s, 4 * s);
  ctx.bezierCurveTo(39 * s, 4 * s, 46 * s, 10 * s, 50 * s, 18 * s);
  ctx.bezierCurveTo(54 * s, 10 * s, 61 * s, 4 * s, 70 * s, 4 * s);
  ctx.bezierCurveTo(83 * s, 4 * s, 95 * s, 12 * s, 95 * s, 27 * s);
  ctx.bezierCurveTo(95 * s, 45 * s, 82 * s, 66 * s, 50 * s, 88 * s);
  ctx.closePath();
}

function paintGoldFoil(canvas, label) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 136;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  drawHeartPath(ctx, size, size);
  ctx.clip();

  // Rich brushed antique gold foil base
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#FFF1BA');
  grad.addColorStop(0.28, '#DFB44B');
  grad.addColorStop(0.54, '#B98724');
  grad.addColorStop(0.78, '#F6DA86');
  grad.addColorStop(1, '#9E6E18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle brushed foil grain lines
  ctx.strokeStyle = 'rgba(255, 250, 224, 0.22)';
  ctx.lineWidth = 0.8;
  for (let i = -size; i < size * 2; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - 40, size);
    ctx.stroke();
  }

  // Embossed glint dots
  ctx.fillStyle = 'rgba(255, 252, 232, 0.45)';
  for (let i = 0; i < 28; i++) {
    const x = (i * 37) % size;
    const y = (i * 53) % (size * 0.85);
    ctx.fillRect(x, y, 2, 2);
  }

  // Engraved label inside heart
  ctx.fillStyle = '#4B1018';
  ctx.font = '700 12px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦', size / 2, size * 0.34);
  ctx.font = '700 11px "DM Sans", sans-serif';
  ctx.fillText(label.toUpperCase(), size / 2, size * 0.48);
  ctx.font = 'italic 11px "Cormorant Garamond", serif';
  ctx.fillText('scratch', size / 2, size * 0.6);

  ctx.restore();
}

function ScratchHeart({ item, revealed, onReveal, lang, resetTick }) {
  const canvasRef = useRef(null);
  const scratchingRef = useRef(false);
  const movedRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    strokesRef.current = 0;
    paintGoldFoil(c, lang === 'hi' ? item.hi : item.label);
  }, [item.label, item.hi, lang, resetTick]);

  const scratchAt = useCallback(
    (clientX, clientY) => {
      const c = canvasRef.current;
      if (!c || revealed) return;
      const rect = c.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 136;
      const y = ((clientY - rect.top) / rect.height) * 136;
      const ctx = c.getContext('2d');
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      strokesRef.current += 1;

      if (strokesRef.current % 6 === 0) {
        try {
          const sample = ctx.getImageData(0, 0, c.width, c.height).data;
          let transparent = 0;
          let total = 0;
          for (let i = 3; i < sample.length; i += 64) {
            total += 1;
            if (sample[i] < 40) transparent += 1;
          }
          if (total > 0 && transparent / total > 0.36) {
            onReveal(item.id, rect);
          }
        } catch {
          if (strokesRef.current > 18) onReveal(item.id, rect);
        }
      }
    },
    [item.id, onReveal, revealed]
  );

  const handlePointerDown = (e) => {
    if (revealed) return;
    scratchingRef.current = true;
    movedRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!scratchingRef.current || revealed) return;
    movedRef.current = true;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    if (!scratchingRef.current) return;
    scratchingRef.current = false;
    if (!movedRef.current && !revealed) {
      // Smooth single-tap fallback for quick mobile UX
      onReveal(item.id, e.currentTarget.getBoundingClientRect());
    }
  };

  return (
    <motion.div
      whileTap={{ scale: 0.94 }}
      className="relative flex aspect-square w-full select-none flex-col items-center justify-center"
      style={{ touchAction: 'none' }}
    >
      {/* Revealed inner cream/wine heart bezel */}
      <svg viewBox="0 0 100 92" className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]" aria-hidden="true">
        <path
          d="M50 86 C20 66 6 46 6 27 C6 13 17 4 30 4 C39 4 46 9 50 17 C54 9 61 4 70 4 C83 4 94 13 94 27 C94 46 80 66 50 86 Z"
          fill="#FFF5DE"
          stroke="#FFE299"
          strokeWidth="2.4"
        />
        <path
          d="M50 80 C24 62 12 44 12 27 C12 16 20 9 30 9 C38 9 45 14 50 22 C55 14 62 9 70 9 C80 9 88 16 88 27 C88 44 76 62 50 80 Z"
          fill="none"
          stroke="#C84B2A"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="2 2.5"
        />
      </svg>

      {/* Revealed date typography */}
      <motion.div
        animate={{ scale: revealed ? 1.05 : 0.92, opacity: revealed ? 1 : 0.88 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none relative z-0 flex flex-col items-center pb-2.5 text-center"
      >
        <span className="font-yatra text-[1.7rem] leading-none text-[#4B1018] sm:text-[2rem]">
          {item.value}
        </span>
        <span className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#9B2D16]">
          {item.sub}
        </span>
      </motion.div>

      {/* Interactive scratchable metallic gold foil canvas */}
      <motion.canvas
        ref={canvasRef}
        aria-label={`Scratch or tap to reveal ${item.label}`}
        role="button"
        tabIndex={revealed ? -1 : 0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { scratchingRef.current = false; }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onReveal(item.id, e.currentTarget.getBoundingClientRect());
          }
        }}
        animate={{ opacity: revealed ? 0 : 1, scale: revealed ? 1.08 : 1 }}
        transition={{ duration: 0.45 }}
        className={`absolute inset-0 z-10 h-full w-full cursor-pointer drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE299] ${
          revealed ? 'pointer-events-none' : ''
        }`}
      />
    </motion.div>
  );
}

/**
 * 3 Touch-Scratchable Metallic Gold Foil Hearts (11 | FEB | 2027)
 * Inspired by Royal Blush & Punjabi Sikh, crafted in Maharaja Patrika palette.
 */
export default function GoldFoilHearts({ lang = 'en' }) {
  const [revealed, setRevealed] = useState({});
  const [resetTick, setResetTick] = useState(0);

  const revealOne = useCallback((id, rect) => {
    setRevealed((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      playTempleBell();
      try { navigator.vibrate?.(16); } catch { /* ignore */ }
      if (Object.keys(next).length === 3) {
        window.dispatchEvent(
          new CustomEvent('wedding-petal-burst', {
            detail: rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined,
          })
        );
      }
      return next;
    });
  }, []);

  const revealAll = (e) => {
    setRevealed({ day: true, month: true, year: true });
    playTempleBell();
    const r = e?.currentTarget?.getBoundingClientRect?.();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined,
      })
    );
  };

  const reset = () => {
    setRevealed({});
    setResetTick((t) => t + 1);
  };

  const count = Object.keys(revealed).length;
  const allDone = count === 3;

  return (
    <div className="mx-auto mt-10 max-w-[390px] text-center">
      <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFE299]">
        <Sparkles className="h-3 w-3" />
        {lang === 'hi' ? 'शुभ तिथि प्रकट करें' : 'Scratch to Save the Date'}
        <Sparkles className="h-3 w-3" />
      </p>
      <p className="mt-1 font-serif text-lg italic text-[#FFF5DE]/88">
        {allDone
          ? lang === 'hi'
            ? 'गुरुवार, 11 फरवरी 2027 · बारात रात्रि 8:00 बजे'
            : 'Thursday, 11 February 2027 · Baraat at 8:00 PM'
          : lang === 'hi'
          ? 'सुनहरे दिलों को खुरचें या टैप करें'
          : 'Scratch or tap each gold foil heart'}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {HEARTS.map((h) => (
          <ScratchHeart
            key={h.id}
            item={h}
            revealed={!!revealed[h.id]}
            onReveal={revealOne}
            lang={lang}
            resetTick={resetTick}
          />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        {!allDone ? (
          <button
            type="button"
            onClick={revealAll}
            className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FFE299] underline decoration-[#FFE299]/60 underline-offset-4 transition hover:text-[#FFF5DE]"
          >
            {lang === 'hi' ? 'तीनों दिखाएँ' : 'Reveal All Three'}
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FFE299]/85 transition hover:text-[#FFF5DE]"
          >
            <RotateCcw className="h-3 w-3" /> {lang === 'hi' ? 'फिर से खुरचें' : 'Scratch Again'}
          </button>
        )}
      </div>
    </div>
  );
}
