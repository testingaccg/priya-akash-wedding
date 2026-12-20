import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { soundEngine } from '../utils/soundEngine';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Full-screen carved sage & sandstone courtyard double doors.
 * Tapping the central embossed P & A medallion parts the doors forward
 * and starts the wedding soundtrack inside the user gesture.
 */
export default function CourtyardGate({ onOpen }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    try {
      soundEngine.beginCelebration?.();
    } catch {
      /* ignore audio block */
    }
    try {
      navigator.vibrate?.(18);
    } catch {
      /* ignore */
    }
    setTimeout(() => onOpen(), 1050);
  };

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-parchment"
      style={{ perspective: '1400px' }}
      role="dialog"
      aria-modal="true"
      aria-label="Open Priya and Akash wedding invitation"
    >
      {/* Left Door Leaf */}
      <motion.div
        animate={opening ? { x: '-102%', rotateY: -18 } : { x: 0, rotateY: 0 }}
        transition={{ duration: 1.05, ease: EASE }}
        style={{ transformOrigin: 'left center' }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-brass-light/70 bg-sage shadow-2xl"
      >
        <img
          src="./images/courtyard-doors.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-[200%] max-w-none object-cover object-left"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/25" />
      </motion.div>

      {/* Right Door Leaf */}
      <motion.div
        animate={opening ? { x: '102%', rotateY: 18 } : { x: 0, rotateY: 0 }}
        transition={{ duration: 1.05, ease: EASE }}
        style={{ transformOrigin: 'right center' }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-brass-light/70 bg-sage shadow-2xl"
      >
        <img
          src="./images/courtyard-doors.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-[200%] max-w-none -translate-x-1/2 object-cover object-right"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/15 via-transparent to-black/25" />
      </motion.div>

      {/* Subtle top label */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="pointer-events-none absolute top-[max(2rem,env(safe-area-inset-top))] z-10 text-center"
          >
            <p className="rounded-full border border-brass-light/60 bg-parchment/90 px-4 py-1 font-hindi text-xs font-medium tracking-[0.12em] text-sage shadow-sm backdrop-blur-sm">
              ॥ श्री गणेशाय नमः ॥
            </p>
            {GUEST.name && (
              <p className="mt-2 rounded-full bg-parchment/85 px-4 py-0.5 font-serif text-base italic text-ink shadow-sm">
                Dearest {GUEST.name}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Central Embossed Medallion Button */}
      <AnimatePresence>
        {!opening && (
          <motion.button
            type="button"
            onClick={handleOpen}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.18 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="group relative z-20 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-brass-light bg-sage/95 text-parchment shadow-[0_18px_48px_rgba(20,30,22,0.55)] ring-4 ring-brass-light/30 backdrop-blur-sm focus:outline-none sm:h-40 sm:w-40"
          >
            <span className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-brass-light/65" />
            <span className="font-serif text-[1.95rem] font-medium tracking-[0.06em] text-brass-light">
              P &amp; A
            </span>
            <span className="mt-1 h-px w-10 bg-brass-light/50" />
            <span className="mt-2 font-sans text-[9px] font-semibold uppercase tracking-[0.26em] text-parchment/90">
              Tap to Open
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom Whisper Caption */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            className="pointer-events-none absolute bottom-[max(2.2rem,env(safe-area-inset-bottom))] z-10 text-center"
          >
            <button
              type="button"
              onClick={handleOpen}
              className="btn-courtyard pointer-events-auto px-6 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em]"
            >
              Open the Invitation
            </button>
            <p className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-parchment/90 drop-shadow">
              {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.couple.city}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
