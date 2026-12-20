import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl } from '../utils/calendar';
import { useLang } from '../context/LangContext';

/**
 * Scroll progress hairline (all screens) + ultra-refined mobile bottom action bar
 * that slides in once the guest scrolls past the hero (90% of guests open on mobile!).
 */
export default function MobileChrome() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowBar(latest > 420);
    });
  }, [scrollY]);

  return (
    <>
      {/* Quiet brass scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-terracotta/90"
        aria-hidden="true"
      />

      {/* Mobile-first sticky bottom dock (visible only on phones after scrolling hero) */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-brass/35 bg-alabaster/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md sm:hidden"
            aria-label="Quick wedding actions"
          >
            <div className="mx-auto flex max-w-md items-center justify-between gap-2">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-umber/20 bg-umber text-[10.5px] font-medium uppercase tracking-[0.16em] text-alabaster active:scale-[0.98]"
              >
                <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                {lang === 'hi' ? 'रास्ता' : 'Directions'}
              </a>
              <a
                href={googleCalendarUrl(ev)}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-brass/50 bg-sandstone/70 text-[10.5px] font-medium uppercase tracking-[0.16em] text-umber active:scale-[0.98]"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {lang === 'hi' ? 'सेव करें' : 'Save Date'}
              </a>
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Toggle language"
                className="flex min-h-[44px] min-w-[52px] items-center justify-center border border-brass/40 bg-alabaster text-[11px] font-semibold text-terracotta active:scale-[0.98]"
              >
                {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
