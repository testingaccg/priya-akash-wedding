import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl } from '../utils/calendar';

const EASE = [0.22, 1, 0.36, 1];

function useCountdown(targetISO) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      mins: Math.floor((diff / (1000 * 60)) % 60),
      secs: Math.floor((diff / 1000) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [targetISO]);
  return t;
}

const TICKER_ITEMS = [
  'PRIYA & AKASH',
  '11 FEBRUARY 2027',
  'CENTRAL PARK BANQUET · FARIDABAD',
  'JAIPUR MEETS DELHI-NCR',
  '#PRIYAWEDSAKASH',
  '॥ शुभ विवाह ॥',
];

export default function FestiveHero() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const t = useCountdown(WEDDING_DATA.couple.ceremonyISO);

  const burst = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      })
    );
  };

  return (
    <header className="relative overflow-hidden bg-ivory">
      {/* Subtle Bandhani dot pattern + warm sunlit glow */}
      <div className="bandhani-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFD166 0%, #FDE8EE 55%, transparent 75%)' }}
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <a href="#top" className="inline-flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rani text-xs font-extrabold tracking-wider text-marigold-bright shadow-sm">
            P&amp;A
          </span>
          <span className="hidden text-xs font-bold uppercase tracking-[0.2em] text-rani-deep sm:inline">
            {WEDDING_DATA.couple.hashtag}
          </span>
        </a>

        <nav className="flex items-center gap-2 sm:gap-5" aria-label="Primary">
          <a href="#journey" className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-ink/75 hover:text-rani sm:inline">
            {lang === 'hi' ? 'संगम' : 'Two Cities'}
          </a>
          <a href="#details" className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-ink/75 hover:text-rani sm:inline">
            {lang === 'hi' ? 'कार्यक्रम' : 'Details'}
          </a>
          <a href="#faceoff" className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-ink/75 hover:text-rani sm:inline">
            {lang === 'hi' ? 'खेल' : 'Team Game'}
          </a>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-rani/30 bg-ivory/90 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-rani shadow-sm transition hover:bg-rani hover:text-ivory"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </nav>
      </div>

      {/* Centered Poster Hero Composition */}
      <div id="top" className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-12 pt-10 text-center sm:px-8 sm:pb-16 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-marigold/50 bg-marigold-soft/90 px-4 py-1.5 text-xs font-semibold text-rani-deep shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
          <span className="font-hindi">॥ श्री गणेशाय नमः ॥</span>
          <span className="opacity-40">•</span>
          <span className="uppercase tracking-[0.14em] text-[10px]">
            {lang === 'hi' ? 'शुभ विवाह निमंत्रण' : 'Shubh Vivah Invite'}
          </span>
        </motion.div>

        {GUEST.name && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-5 font-serif text-2xl italic text-mint sm:text-3xl"
          >
            {lang === 'hi' ? `प्रिय ${GUEST.name}, आपका हार्दिक स्वागत है!` : `Dearest ${GUEST.name}, you’re invited!`}
          </motion.p>
        )}

        {/* Sculptural Arch Card Framing the Names */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
          className="relative mt-7 w-full max-w-3xl overflow-hidden rounded-t-[10rem] rounded-b-[2rem] border-2 border-marigold/60 bg-gradient-to-b from-rani-soft/75 via-ivory to-cream/70 px-6 pb-10 pt-14 shadow-[0_28px_70px_-28px_rgba(184,37,82,0.32)] sm:rounded-t-[16rem] sm:px-14 sm:pb-12 sm:pt-20"
        >
          {/* Inner hairline arch */}
          <div
            className="pointer-events-none absolute inset-3 rounded-t-[9rem] rounded-b-[1.5rem] border border-dashed border-rani/30 sm:inset-4 sm:rounded-t-[15rem]"
            aria-hidden="true"
          />

          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-rani-deep/80">
            {lang === 'hi' ? 'जयपुर × दिल्ली-एनसीआर का पावन संगम' : 'Jaipur meets Delhi-NCR'}
          </p>

          <h1 className="mt-4 font-display text-[clamp(3.2rem,11vw,6.2rem)] font-bold leading-[0.98] tracking-tight text-rani">
            {WEDDING_DATA.couple.bride}
            <span className="mx-3 inline-block font-serif text-[0.72em] font-normal italic text-marigold sm:mx-4">
              &amp;
            </span>
            {WEDDING_DATA.couple.groom}
          </h1>

          <p className="mt-3 font-hindi text-lg font-semibold text-kansa-muted sm:text-xl">
            प्रिया एवं आकाश
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-ink/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-rani" aria-hidden="true" />
              Central Park Banquet, Faridabad
            </span>
            <span className="hidden text-marigold sm:inline">•</span>
            <span>Thursday, 11 February 2027</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ev.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-festive-primary inline-flex min-h-[48px] items-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <MapPin className="h-4 w-4 text-marigold-bright" aria-hidden="true" />
              {lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}
            </a>
            <a
              href={googleCalendarUrl(ev)}
              target="_blank"
              rel="noreferrer"
              className="btn-festive-outline inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <CalendarPlus className="h-4 w-4 text-rani" aria-hidden="true" />
              {lang === 'hi' ? 'कैलेंडर में जोड़ें' : 'Save Date'}
            </a>
            <button
              type="button"
              onClick={burst}
              className="btn-festive-outline inline-flex min-h-[48px] items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <Sparkles className="h-4 w-4 text-marigold" aria-hidden="true" />
              {lang === 'hi' ? 'फूल बरसाएँ' : 'Shower Petals'}
            </button>
          </div>
        </motion.div>

        {/* Horizontal Countdown Pill Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
          className="mt-8 grid w-full max-w-xl grid-cols-4 gap-2.5 sm:gap-3"
          aria-label="Countdown to the wedding"
        >
          {[
            { v: t.days, label: lang === 'hi' ? 'दिन' : 'Days' },
            { v: t.hours, label: lang === 'hi' ? 'घंटे' : 'Hours' },
            { v: t.mins, label: lang === 'hi' ? 'मिनट' : 'Mins' },
            { v: t.secs, label: lang === 'hi' ? 'सेकंड' : 'Secs' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-marigold/35 bg-white/85 px-2 py-3 shadow-sm backdrop-blur-sm sm:py-4"
            >
              <p className="font-display text-2xl font-bold text-rani sm:text-4xl">
                {String(item.v).padStart(2, '0')}
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scrolling Festive Marquee Ticker */}
      <div className="relative overflow-hidden border-y border-marigold/40 bg-rani py-3 text-marigold-bright">
        <div className="marquee-track flex items-center gap-8 text-[11px] font-extrabold uppercase tracking-[0.26em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((txt, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-marigold-bright/80" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
