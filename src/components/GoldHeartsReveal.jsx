import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const HEARTS = [
  { id: 'day', label: 'Day', value: '11', sub: 'Thursday' },
  { id: 'month', label: 'Month', value: 'FEB', sub: 'February' },
  { id: 'year', label: 'Year', value: '2027', sub: '8:00 PM' },
];

export default function GoldHeartsReveal() {
  const [revealed, setRevealed] = useState({});

  const revealOne = (id, e) => {
    setRevealed((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      if (Object.keys(next).length === 3) {
        const r = e?.currentTarget?.getBoundingClientRect?.();
        window.dispatchEvent(
          new CustomEvent('wedding-petal-burst', {
            detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined,
          })
        );
      }
      return next;
    });
    try { navigator.vibrate?.(16); } catch { /* ignore */ }
  };

  const allDone = Object.keys(revealed).length === 3;

  return (
    <div className="mx-auto max-w-[360px]">
      <p className="font-jost text-[10px] font-medium uppercase tracking-[0.28em] text-[#DFC180]">
        Save the Date
      </p>
      <h2 className="font-satisfy mt-1 text-4xl text-[#FDF6EE]">
        Reveal Our Big Day
      </h2>
      <p className="mt-1 font-serif text-base italic text-[#FDF6EE]/80">
        {allDone ? 'Baraat at 8:00 PM · Central Park Banquet' : 'Tap each golden heart to reveal'}
      </p>

      <div className="mt-7 grid grid-cols-3 gap-3">
        {HEARTS.map((h) => {
          const isOpen = !!revealed[h.id];
          return (
            <motion.button
              key={h.id}
              type="button"
              onClick={(e) => revealOne(h.id, e)}
              whileTap={{ scale: 0.9 }}
              className="relative flex aspect-square flex-col items-center justify-center focus:outline-none"
            >
              <svg viewBox="0 0 100 92" className="absolute inset-0 h-full w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.32)]">
                <defs>
                  <linearGradient id={`g-${h.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F4DCA0" />
                    <stop offset="50%" stopColor="#B88D3E" />
                    <stop offset="100%" stopColor="#E7CA82" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 86 C20 66 6 46 6 27 C6 13 17 4 30 4 C39 4 46 9 50 17 C54 9 61 4 70 4 C83 4 94 13 94 27 C94 46 80 66 50 86 Z"
                  fill={isOpen ? 'rgba(255,251,246,0.08)' : `url(#g-${h.id})`}
                  stroke="#DFC180"
                  strokeWidth="2"
                />
              </svg>

              <motion.span
                key={isOpen ? 'open' : 'closed'}
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex flex-col items-center pb-2 text-center"
              >
                {isOpen ? (
                  <>
                    <span className="font-italiana text-2xl tracking-wider text-[#FDF6EE] sm:text-3xl">
                      {h.value}
                    </span>
                    <span className="mt-0.5 font-jost text-[8px] uppercase tracking-[0.18em] text-[#DFC180]">
                      {h.sub}
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-[#5E1220]" aria-hidden="true" />
                    <span className="mt-0.5 font-jost text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#5E1220]">
                      {h.label}
                    </span>
                  </>
                )}
              </motion.span>
            </motion.button>
          );
        })}
      </div>

      {!allDone && (
        <button
          type="button"
          onClick={(e) => {
            setRevealed({ day: true, month: true, year: true });
            const r = e.currentTarget.getBoundingClientRect();
            window.dispatchEvent(
              new CustomEvent('wedding-petal-burst', {
                detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
              })
            );
          }}
          className="mt-5 font-jost text-[10px] uppercase tracking-[0.22em] text-[#DFC180] underline underline-offset-4"
        >
          Reveal all three
        </button>
      )}
    </div>
  );
}
