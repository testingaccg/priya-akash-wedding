import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl } from '../utils/calendar';
import { useLang } from '../context/LangContext';
import { soundEngine } from '../utils/soundEngine';

/**
 * Tactile embossed foil square card inspired by Heritage Courtyard.
 * Tap once to flip and reveal the wedding date, Baraat timing & venue.
 */
export default function RevealDateCard() {
  const { lang } = useLang();
  const [revealed, setRevealed] = useState(false);
  const ev = WEDDING_DATA.events[0];

  const toggle = () => {
    setRevealed((r) => !r);
    try {
      soundEngine.playSoftTick?.();
    } catch {
      /* ignore */
    }
    try {
      navigator.vibrate?.(15);
    } catch {
      /* ignore */
    }
  };

  return (
    <section className="px-5 py-12 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sage-mid">
        {lang === 'hi' ? 'शुभ दिन' : 'A Day to Remember'}
      </p>
      <h2 className="mt-1.5 font-serif text-3xl font-medium text-sage sm:text-4xl">
        {lang === 'hi' ? <span className="font-hindi">तारीख़ देखें</span> : 'Save the Date'}
      </h2>
      <p className="mt-1 text-xs italic text-muted">
        {revealed
          ? lang === 'hi' ? 'पुनः बंद करने के लिए टैप करें' : 'Tap to flip back'
          : lang === 'hi' ? 'खोलने के लिए कार्ड पर टैप करें' : 'Tap the seal to reveal the date'}
      </p>

      <div className="mx-auto mt-6 w-full max-w-[280px]" style={{ perspective: '1000px' }}>
        <motion.button
          type="button"
          onClick={toggle}
          animate={{ rotateY: revealed ? 180 : 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative block h-[280px] w-full cursor-pointer focus:outline-none"
          aria-label={revealed ? 'Hide wedding date card' : 'Tap to reveal wedding date'}
        >
          {/* Front: Embossed Sage & Gold Medallion */}
          <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-brass-light/80 bg-sage p-6 text-parchment shadow-[0_20px_44px_-16px_rgba(46,71,53,0.45)]">
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-brass-light/55" />
            <Sparkles className="h-5 w-5 text-brass-light" aria-hidden="true" />
            <p className="mt-3 font-serif text-5xl font-medium tracking-wider text-brass-light">
              P &amp; A
            </p>
            <span className="my-3 h-px w-12 bg-brass-light/50" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-parchment/90">
              {lang === 'hi' ? 'टैप करके खोलें' : 'Reveal the Date'}
            </p>
          </div>

          {/* Back: Revealed Parchment Keepsake */}
          <div
            style={{ transform: 'rotateY(180deg)' }}
            className="backface-hidden patrika-border absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#FCF7EC] p-6 text-ink"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-sage-mid">
              Thursday
            </p>
            <p className="mt-1 font-serif text-6xl font-semibold leading-none text-sage">
              11
            </p>
            <p className="mt-1 font-serif text-xl font-semibold uppercase tracking-[0.12em] text-ink">
              February 2027
            </p>
            <span className="my-3 h-px w-14 bg-brass/60" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass-muted">
              Baraat · 8:00 PM
            </p>
            <p className="mt-1 font-serif text-base italic text-ink/80">
              Central Park Banquet, Faridabad
            </p>
          </div>
        </motion.button>
      </div>

      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5"
        >
          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className="btn-courtyard inline-flex min-h-[42px] items-center gap-2 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
            Add to Google Calendar
          </a>
        </motion.div>
      )}
    </section>
  );
}
