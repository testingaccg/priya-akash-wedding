import { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { toast } from '../utils/toast';
import { useLang } from '../context/LangContext';

const BLESSINGS = [
  { id: 'khamma', label: 'Khamma Ghani', sub: 'Jaipur warmth', color: 'bg-rani-soft text-rani border-rani/25' },
  { id: 'badhai', label: 'Badhai Ho!', sub: 'Big congratulations', color: 'bg-marigold-soft text-rani-deep border-marigold/40' },
  { id: 'chakde', label: 'Dhol Bajne Do', sub: 'Delhi-NCR energy', color: 'bg-mint-soft text-mint border-mint/25' },
  { id: 'love', label: 'Forever Together', sub: 'Endless blessings', color: 'bg-cream text-kansa-muted border-kansa/35' },
];

export default function BlessingWall() {
  const { lang } = useLang();
  const [count, setCount] = useState(108);

  const send = (b, e) => {
    setCount((c) => c + 1);
    toast(`${b.label} — blessing added for Priya & Akash!`);
    const r = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      })
    );
  };

  return (
    <section className="bg-cream/65 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-marigold/50 bg-white px-4 py-1.5 text-xs font-bold text-rani shadow-sm">
          <Heart className="h-3.5 w-3.5 fill-rani text-rani" aria-hidden="true" />
          <span>{count} blessings showered</span>
        </div>

        <h2 className="mt-4 font-display text-3xl font-bold text-ink sm:text-5xl">
          {lang === 'hi' ? <span className="font-hindi">अपना आशीर्वाद भेजें</span> : 'Send A Blessing'}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-ink/70 sm:text-base">
          Tap a wish below to shower Priya &amp; Akash with marigold petals!
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BLESSINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={(e) => send(b, e)}
              className={`group flex flex-col items-center rounded-2xl border p-5 transition-transform duration-150 hover:-translate-y-1 hover:shadow-md active:scale-95 ${b.color}`}
            >
              <Sparkles className="h-5 w-5 opacity-80 transition group-hover:scale-110" aria-hidden="true" />
              <span className="mt-2 font-display text-lg font-bold leading-tight">{b.label}</span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70">
                {b.sub}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
