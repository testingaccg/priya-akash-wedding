import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const MATCHUPS = [
  {
    id: 'food',
    prompt: 'Ultimate Wedding Snack?',
    promptHi: 'शादी का सबसे प्यारा स्वाद?',
    left: { label: 'Dal Baati & Churma', team: 'Team Jaipur', pct: 52 },
    right: { label: 'Chole Bhature', team: 'Team Dilli', pct: 48 },
  },
  {
    id: 'dance',
    prompt: 'Who owns the dance floor?',
    promptHi: 'डांस फ्लोर पर कौन छाएगा?',
    left: { label: 'Team Priya (Jaipur)', team: 'Bride’s Side', pct: 50 },
    right: { label: 'Team Akash (Dilli)', team: 'Groom’s Side', pct: 50 },
  },
  {
    id: 'late',
    prompt: 'Who gets ready faster?',
    promptHi: 'जल्दी कौन तैयार होगा?',
    left: { label: 'Priya', team: 'Jaipur', pct: 42 },
    right: { label: 'Akash', team: 'Delhi-NCR', pct: 58 },
  },
  {
    id: 'music',
    prompt: 'First song on the DJ?',
    promptHi: 'DJ पर पहला गाना?',
    left: { label: 'Ghoomar / Rajasthani', team: 'Team Jaipur', pct: 46 },
    right: { label: 'Punjabi Dhol Banger', team: 'Team Dilli', pct: 54 },
  },
];

export default function TeamFaceOff() {
  const { lang } = useLang();
  const [votes, setVotes] = useState({});

  const castVote = (id, side, e) => {
    setVotes((prev) => ({ ...prev, [id]: side }));
    const r = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      })
    );
  };

  return (
    <section id="faceoff" className="bg-rani py-16 text-ivory sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-ivory/15 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-marigold-bright">
            Interactive Wedding Poll
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            {lang === 'hi' ? (
              <span className="font-hindi">टीम जयपुर vs टीम दिल्ली</span>
            ) : (
              <>
                Team <span className="italic text-marigold-bright">Jaipur</span> vs Team{' '}
                <span className="italic text-marigold-bright">Dilli</span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-ivory/80 sm:text-base">
            Pick your side on these friendly wedding debates before 11 February!
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {MATCHUPS.map((m) => {
            const picked = votes[m.id];
            const leftPct = picked === 'left' ? Math.min(82, m.left.pct + 12) : picked === 'right' ? Math.max(18, m.left.pct - 12) : m.left.pct;
            const rightPct = 100 - leftPct;

            return (
              <div
                key={m.id}
                className="rounded-3xl border border-ivory/20 bg-ivory/10 p-6 backdrop-blur-sm"
              >
                <p className="font-display text-xl font-semibold text-ivory">
                  {lang === 'hi' ? <span className="font-hindi">{m.promptHi}</span> : m.prompt}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={(e) => castVote(m.id, 'left', e)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      picked === 'left'
                        ? 'border-marigold-bright bg-marigold-bright text-plum shadow-md'
                        : 'border-ivory/25 bg-ivory/10 text-ivory hover:bg-ivory/20'
                    }`}
                  >
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] opacity-75">
                      {m.left.team}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug">{m.left.label}</p>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => castVote(m.id, 'right', e)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      picked === 'right'
                        ? 'border-marigold-bright bg-marigold-bright text-plum shadow-md'
                        : 'border-ivory/25 bg-ivory/10 text-ivory hover:bg-ivory/20'
                    }`}
                  >
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] opacity-75">
                      {m.right.team}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug">{m.right.label}</p>
                  </button>
                </div>

                {picked && (
                  <div className="mt-4">
                    <div className="flex justify-between text-[11px] font-bold text-marigold-bright">
                      <span>{leftPct}%</span>
                      <span>{rightPct}%</span>
                    </div>
                    <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-ivory/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${leftPct}%` }}
                        transition={{ duration: 0.45 }}
                        className="h-full bg-marigold-bright"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
