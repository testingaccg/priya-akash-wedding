import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl } from '../utils/calendar';
import { soundEngine } from '../utils/soundEngine';

const EASE = [0.22, 1, 0.36, 1];

/** Interactive hanging brass temple bell (inspired by Ram Mandir Classic) */
function BrassBell({ cordHeight = 28, delay = 0 }) {
  const [ringKey, setRingKey] = useState(0);

  const ring = () => {
    setRingKey((k) => k + 1);
    try {
      soundEngine.playSoftTick?.();
    } catch {
      /* ignore */
    }
    try {
      navigator.vibrate?.(12);
    } catch {
      /* ignore */
    }
  };

  return (
    <motion.button
      type="button"
      onClick={ring}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      aria-label="Ring temple bell"
      className="group flex flex-col items-center focus:outline-none"
    >
      <span
        key={ringKey}
        className={`flex flex-col items-center ${ringKey > 0 ? 'bell-ringing' : ''}`}
      >
        <span
          className="w-px bg-gradient-to-b from-brass/40 to-brass"
          style={{ height: `${cordHeight}px` }}
        />
        <svg viewBox="0 0 28 32" className="h-7 w-6 text-brass drop-shadow-sm transition-transform group-hover:scale-105" fill="none">
          <circle cx="14" cy="3" r="2" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M14 5 C8 5 7 12 6 19 C5 22 3 24 3 25 H25 C25 24 23 22 22 19 C21 12 20 5 14 5 Z"
            fill="#DFC487"
            fillOpacity="0.88"
            stroke="#8F6A29"
            strokeWidth="1.1"
          />
          <path d="M7 20 H21" stroke="#8F6A29" strokeWidth="0.9" opacity="0.7" />
          <circle cx="14" cy="27.5" r="2.2" fill="#8F6A29" />
        </svg>
      </span>
    </motion.button>
  );
}

function useLiveCountdown(targetISO) {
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

export default function CourtyardHero() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const countdown = useLiveCountdown(WEDDING_DATA.couple.ceremonyISO);

  return (
    <header id="top" className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-3 pb-10 pt-2 sm:px-6 sm:pb-14">
      {/* Subtle watercolor Jaipur Jharokha arch framing the entire hero */}
      <img
        src="./images/jharokha-hero.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.94]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(247,238,220,0.88) 0%, rgba(247,238,220,0.45) 70%, rgba(247,238,220,0.12) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top Row: 4 Interactive Hanging Brass Bells + Language Toggle */}
      <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center">
        <div className="flex w-full items-start justify-around px-6">
          <BrassBell cordHeight={20} delay={0.1} />
          <BrassBell cordHeight={36} delay={0.2} />
          <BrassBell cordHeight={36} delay={0.28} />
          <BrassBell cordHeight={20} delay={0.36} />
        </div>
        <button
          type="button"
          onClick={toggleLang}
          className="mt-2 rounded-full border border-brass/50 bg-parchment/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-sage backdrop-blur-sm transition hover:bg-sage hover:text-parchment"
        >
          {lang === 'en' ? 'हिंदी' : 'EN'}
        </button>
      </div>

      {/* Centered Invitation Names & Details */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        className="relative z-10 my-auto flex w-full max-w-[420px] flex-col items-center px-4 py-8 text-center"
      >
        <p className="font-hindi text-xs font-medium tracking-[0.16em] text-brass-muted">
          ॥ श्री गणेशाय नमः ॥
        </p>

        <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-sage-mid">
          {lang === 'hi' ? 'परिवार के आशीर्वाद सहित' : 'Together With Their Families'}
        </p>

        {GUEST.name && (
          <p className="mt-2 font-serif text-lg italic text-sage">
            {lang === 'hi' ? `प्रिय ${GUEST.name},` : `Dearest ${GUEST.name},`}
          </p>
        )}

        <h1 className="mt-3 font-script text-[clamp(3.3rem,15vw,4.9rem)] leading-[0.98] text-sage drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
          {WEDDING_DATA.couple.bride}
        </h1>
        <span className="my-0.5 font-serif text-xl italic text-brass">&amp;</span>
        <h1 className="font-script text-[clamp(3.3rem,15vw,4.9rem)] leading-[0.98] text-sage drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
          {WEDDING_DATA.couple.groom}
        </h1>

        <p className="mt-2 font-hindi text-sm font-medium text-muted">
          प्रिया एवं आकाश
        </p>

        <p className="mt-4 max-w-[280px] font-serif text-[17px] italic leading-snug text-ink/85">
          {lang === 'hi'
            ? 'आपको हमारे शुभ विवाह समारोह में सादर आमंत्रित करते हैं'
            : 'Joyfully invite you to celebrate their wedding'}
        </p>

        <div className="mt-5 h-px w-24 bg-gradient-to-r from-transparent via-brass to-transparent" />

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">
          {lang === 'hi' ? 'गुरुवार, 11 फ़रवरी 2027' : 'Thursday, 11 February 2027'}
        </p>
        <p className="mt-1 font-serif text-lg font-medium text-ink/85">
          Central Park Banquet, Faridabad
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className="btn-courtyard inline-flex min-h-[44px] items-center gap-2 px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
            {lang === 'hi' ? 'तारीख सेव करें' : 'Save the Date'}
          </a>
        </div>
      </motion.div>

      {/* Subtle Countdown Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
        className="relative z-10 grid w-full max-w-[320px] grid-cols-4 gap-2 rounded-2xl border border-brass/40 bg-parchment/88 px-3 py-2.5 text-center backdrop-blur-sm"
        aria-label="Countdown to wedding"
      >
        {[
          { v: countdown.days, l: lang === 'hi' ? 'दिन' : 'Days' },
          { v: countdown.hours, l: lang === 'hi' ? 'घंटे' : 'Hrs' },
          { v: countdown.mins, l: lang === 'hi' ? 'मिनट' : 'Min' },
          { v: countdown.secs, l: lang === 'hi' ? 'से.' : 'Sec' },
        ].map((item) => (
          <div key={item.l}>
            <p className="font-serif text-2xl font-semibold leading-none text-sage">
              {String(item.v).padStart(2, '0')}
            </p>
            <p className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.18em] text-muted">
              {item.l}
            </p>
          </div>
        ))}
      </motion.div>
    </header>
  );
}
