import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { soundEngine } from '../utils/soundEngine';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Tactile Blush-Peach Paper Envelope Gate with Glossy Maroon Wax Seal
 * (inspired by punjabisikhtheme.vercel.app & royalblushtheme.vercel.app).
 */
export default function RoyalCurtainGate({ onOpen }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const enter = () => {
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
    setTimeout(() => onOpen(), 900);
  };

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-peach-paper fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Open Priya and Akash wedding invitation envelope"
    >
      {/* White light-bloom transition when seal breaks */}
      <AnimatePresence>
        {opening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="pointer-events-none fixed inset-0 z-40 bg-[#FFFBF6]"
          />
        )}
      </AnimatePresence>

      <div className="relative flex w-full max-w-[380px] flex-col items-center text-center">
        <p className="font-hindi text-xs font-medium tracking-[0.16em] text-[#9C7228]">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {GUEST.name && (
          <p className="mt-2 font-satisfy text-2xl text-[#641220]">
            Dearest {GUEST.name},
          </p>
        )}

        {/* Textured Paper Envelope */}
        <motion.div
          animate={opening ? { scale: 1.06, y: 12, opacity: 0.15 } : { scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative mt-5 w-full overflow-hidden rounded-xl border border-[#DFC180]/80 bg-[#FBF2E6] shadow-[0_26px_60px_-20px_rgba(94,18,32,0.28)]"
          style={{ aspectRatio: '4 / 4.8' }}
        >
          {/* Subtle inner hairline frame */}
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#B88D3E]/30" />

          {/* Diagonal Envelope Flap SVG */}
          <svg
            viewBox="0 0 400 220"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-[52%] w-full drop-shadow-[0_6px_12px_rgba(94,18,32,0.12)]"
            aria-hidden="true"
          >
            <path d="M0 0 H400 V10 L200 186 L0 10 Z" fill="#F5E5D5" stroke="#DFC180" strokeWidth="1.4" />
            <path d="M18 0 L200 162 L382 0" fill="none" stroke="#B88D3E" strokeWidth="0.9" strokeOpacity="0.45" />
          </svg>

          {/* Subtle pearl dots along top border */}
          <div className="pointer-events-none absolute inset-x-0 top-2 flex justify-center gap-3" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full bg-gradient-to-br from-white via-[#F6EFE6] to-[#D9C7B4] shadow-sm"
              />
            ))}
          </div>

          {/* Glossy Maroon Wax Seal Button */}
          <motion.button
            type="button"
            onClick={enter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            className="wax-seal absolute left-1/2 top-[41%] z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#DFC180]/60 text-[#FDF6EE] focus:outline-none sm:h-28 sm:w-28"
          >
            <span className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#DFC180]/55" />
            <span className="font-italiana text-2xl tracking-[0.1em] text-[#F4DCA0] sm:text-3xl">
              P·A
            </span>
          </motion.button>

          {/* Couple Name & Prompt below Flap */}
          <div className="absolute inset-x-0 bottom-7 px-6 text-center">
            <h1 className="font-satisfy text-4xl text-[#5E1220] sm:text-[2.65rem]">
              {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
            </h1>
            <p className="mt-2 font-jost text-[10px] font-medium uppercase tracking-[0.28em] text-[#8A6D4A]">
              Thursday, 11 February 2027
            </p>
            <p className="mt-1 font-serif text-base italic text-[#641220]/80">
              Central Park Banquet, Faridabad
            </p>
            <button
              type="button"
              onClick={enter}
              className="btn-maroon mt-5 rounded-full px-7 py-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.24em]"
            >
              Tap to Open
            </button>
          </div>
        </motion.div>

        <p className="mt-5 font-jost text-[9.5px] uppercase tracking-[0.24em] text-[#8A6D4A]">
          Tap the wax seal · Sound will begin softly
        </p>
      </div>
    </motion.div>
  );
}
