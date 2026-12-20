import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { soundEngine } from '../utils/soundEngine';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Bright Festive Jaipur Jharokha Doors Intro:
 * Tap anywhere on the doors to swing them open and begin the celebration.
 */
export default function ShubhoDrishtiIntro({ onEnter }) {
  const [opening, setOpening] = useState(false);

  const openDoors = () => {
    if (opening) return;
    setOpening(true);
    try {
      soundEngine.beginCelebration?.();
      soundEngine.playSoftTick?.();
    } catch {
      /* ignore audio errors on restricted devices */
    }
    setTimeout(() => onEnter(), 920);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ivory"
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
    >
      {/* Warm sunburst reveal behind the doors */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #FFF4D4 0%, #FCE7EC 48%, #FFF9F2 100%)',
        }}
      />

      {/* Left carved rani-pink & marigold door */}
      <motion.div
        animate={opening ? { x: '-102%' } : { x: 0 }}
        transition={{ duration: 0.95, ease: EASE }}
        style={{
          background:
            'linear-gradient(125deg, #A32449 0%, #C8325D 55%, #E04472 100%)',
        }}
        className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-kansa-light/80 shadow-2xl"
      >
        <div className="pointer-events-none absolute inset-3 border border-kansa-light/55 sm:inset-6">
          <div className="absolute inset-2 border border-kansa-light/25" />
        </div>
        <span className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-kansa-light bg-marigold-light/30 shadow-md sm:right-5 sm:h-6 sm:w-6" />
      </motion.div>

      {/* Right carved rani-pink & marigold door */}
      <motion.div
        animate={opening ? { x: '102%' } : { x: 0 }}
        transition={{ duration: 0.95, ease: EASE }}
        style={{
          background:
            'linear-gradient(235deg, #A32449 0%, #C8325D 55%, #E04472 100%)',
        }}
        className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-kansa-light/80 shadow-2xl"
      >
        <div className="pointer-events-none absolute inset-3 border border-kansa-light/55 sm:inset-6">
          <div className="absolute inset-2 border border-kansa-light/25" />
        </div>
        <span className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-kansa-light bg-marigold-light/30 shadow-md sm:left-5 sm:h-6 sm:w-6" />
      </motion.div>

      {/* Center Invitation Seal Button */}
      <AnimatePresence>
        {!opening && (
          <motion.button
            type="button"
            onClick={openDoors}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative z-10 mx-4 flex max-w-sm flex-col items-center rounded-2xl border-2 border-kansa-light bg-ivory/95 px-8 py-9 text-center shadow-[0_24px_60px_-15px_rgba(45,30,31,0.45)] backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold sm:px-10 sm:py-10"
          >
            <p className="font-hindi text-sm font-semibold tracking-wide text-sindoor">
              ॥ श्री गणेशाय नमः ॥
            </p>
            {GUEST.name && (
              <p className="mt-2 font-script text-2xl text-emeraldAccent sm:text-3xl">
                Dear {GUEST.name},
              </p>
            )}
            <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-kansa-muted">
              You are cordially invited
            </p>
            <h1 className="mt-2 font-script text-5xl leading-tight text-sindoor sm:text-6xl">
              {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
            </h1>
            <p className="mt-1 font-serif text-base italic text-ink/80">
              {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.couple.city}
            </p>

            <span className="btn-biye-primary mt-6 inline-flex min-h-[46px] items-center gap-2 px-6 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]">
              <Sparkles className="h-3.5 w-3.5 text-marigold-light" aria-hidden="true" />
              Tap to Open Invite
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
