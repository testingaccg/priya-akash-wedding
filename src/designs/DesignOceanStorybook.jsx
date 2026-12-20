import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarPlus, Moon, Sun } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import ScallopEdge from '../components/ScallopEdge';

const EASE = [0.22, 1, 0.36, 1];
const SKY_STARS = [
  { top: '10%', left: '14%', dur: '3.2s', delay: '0.1s' },
  { top: '18%', left: '84%', dur: '4.1s', delay: '0.9s' },
  { top: '28%', left: '22%', dur: '3.7s', delay: '1.3s' },
  { top: '12%', left: '58%', dur: '4.6s', delay: '0.5s' },
  { top: '34%', left: '72%', dur: '3.9s', delay: '1.7s' },
  { top: '22%', left: '42%', dur: '4.4s', delay: '0.3s' },
];

function useCountdown(iso) {
  const calc = () => {
    const diff = Math.max(0, new Date(iso).getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      mins: Math.floor((diff / 60000) % 60),
      secs: Math.floor((diff / 1000) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [iso]);
  return t;
}

/**
 * Direction C — "Ocean-Teal Starry Storybook"
 * Ocean-Teal Starry Sky → Parchment Invitation → Dusty Plum Damask (Day/Night Switch) → Buttercream Yellow Footer
 */
export default function DesignOceanStorybook() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const t = useCountdown(WEDDING_DATA.couple.ceremonyISO);
  const [dayMode, setDayMode] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#12455E]">
      {/* 1. OCEAN-TEAL STARRY NIGHT HERO */}
      <header className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#0C2F41] via-[#12455E] to-[#1A5B75] px-6 pb-16 pt-[max(1.5rem,env(safe-area-inset-top))] text-center text-[#F5EBA3]">
        {SKY_STARS.map((s, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="star-twinkle pointer-events-none absolute h-4 w-4 text-[#F5EBA3]"
            style={{ top: s.top, left: s.left, '--dur': s.dur, '--delay': s.delay }}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
          </svg>
        ))}

        <div className="relative z-10 flex w-full max-w-[460px] items-center justify-between">
          <span className="font-aboreto text-xs tracking-[0.26em] text-[#F5EBA3]">P &amp; A</span>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-[#F5EBA3]/45 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F5EBA3] transition hover:bg-[#F5EBA3]/15"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative z-10 my-auto max-w-[420px]"
        >
          {/* Minimal crescent & geometric diamond emblem */}
          <svg viewBox="0 0 60 60" className="mx-auto h-14 w-14 text-[#F5EBA3]" fill="none" aria-hidden="true">
            <circle cx="30" cy="30" r="24" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 4" />
            <path d="M35 16 A14 14 0 1 0 43 39 A11 11 0 1 1 35 16 Z" fill="currentColor" opacity="0.9" />
          </svg>

          <p className="mt-5 font-hindi text-sm tracking-[0.12em] text-[#F5EBA3]/90">
            ॥ श्री गणेशाय नमः ॥
          </p>

          {GUEST.name && (
            <p className="mt-2 font-serif text-xl italic text-[#F7EFE0]">
              {lang === 'hi' ? `प्रिय ${GUEST.name},` : `Dearest ${GUEST.name},`}
            </p>
          )}

          <h1 className="font-aboreto mt-4 text-[clamp(2.8rem,11vw,4.3rem)] leading-[1.06] tracking-[0.06em] text-[#FFF9E6]">
            {WEDDING_DATA.couple.bride}
            <span className="my-1 block font-serif text-2xl italic tracking-normal text-[#F5EBA3]">
              &amp;
            </span>
            {WEDDING_DATA.couple.groom}
          </h1>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5EBA3]">
            11 February 2027 · Faridabad
          </p>
          <p className="mt-1 font-serif text-lg italic text-[#F7EFE0]/85">
            Central Park Banquet
          </p>
        </motion.div>

        <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F5EBA3]/75">
          Scroll Down
        </p>
      </header>

      <ScallopEdge topColor="#1A5B75" bottomColor="#F7EFE0" />

      {/* 2. WARM PARCHMENT — INVITATION & TWO FAMILIES */}
      <section className="bg-[#F7EFE0] px-6 py-20 text-center text-[#12455E]">
        <div className="mx-auto max-w-[440px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6E5C3E]">
            Together With Their Families
          </p>
          <h2 className="font-aboreto mt-3 text-3xl tracking-[0.05em]">
            {lang === 'hi' ? 'जयपुर से दिल्ली-एनसीआर' : 'Two Homes, One Story'}
          </h2>
          <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#2D3B42]">
            {lang === 'hi'
              ? '“हम आपको गुरुवार, 11 फ़रवरी 2027 को प्रिया और आकाश के शुभ विवाह समारोह में सादर आमंत्रित करते हैं।”'
              : '“With joyful hearts, we invite you to celebrate the wedding of Priya & Akash under the winter stars.”'}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#12455E]/20 bg-[#FCF8EE] p-6">
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#6E5C3E]">
                Bride’s Side
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#12455E]">Jaipur</p>
            </div>
            <div className="border-l border-[#12455E]/15">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#6E5C3E]">
                Groom’s Side
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#12455E]">Delhi-NCR</p>
            </div>
          </div>
        </div>
      </section>

      <ScallopEdge topColor="#F7EFE0" bottomColor={dayMode ? '#E8DEC9' : '#3B2E52'} />

      {/* 3. DUSTY PLUM DAMASK — INTERACTIVE DAY / NIGHT SWITCH + SCHEDULE + QR */}
      <section
        className={`px-6 py-20 text-center transition-colors duration-500 ${
          dayMode ? 'bg-[#E8DEC9] text-[#2E2240]' : 'tex-plum-damask text-[#F5EBA3]'
        }`}
      >
        <div className="mx-auto max-w-[440px]">
          <button
            type="button"
            onClick={() => setDayMode((d) => !d)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] transition ${
              dayMode
                ? 'border-[#3B2E52]/35 bg-white/70 text-[#3B2E52]'
                : 'border-[#F5EBA3]/45 bg-white/10 text-[#F5EBA3]'
            }`}
          >
            {dayMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            {dayMode ? 'Switch to Night' : 'Switch to Day'}
          </button>

          <h2 className="font-aboreto mt-6 text-3xl tracking-[0.05em]">
            {lang === 'hi' ? 'संध्या कार्यक्रम' : 'Order of the Evening'}
          </h2>

          <div className="mt-9 space-y-4">
            {[
              ['8:00 PM', 'Baraat & Welcome', 'बारात एवं स्वागत'],
              ['Following', 'Varmala & Dinner', 'वरमाला एवं प्रीतिभोज'],
              ['Muhurat', 'Saat Pheras', 'पावन सात फेरे'],
            ].map(([time, title, hi]) => (
              <div
                key={title}
                className={`rounded-xl border p-6 transition ${
                  dayMode
                    ? 'border-[#3B2E52]/20 bg-[#FAF5E8]'
                    : 'border-[#F5EBA3]/25 bg-[#2A1F3D]/70'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-75">{time}</p>
                <h3 className="font-aboreto mt-1.5 text-2xl">
                  {lang === 'hi' ? <span className="font-hindi">{hi}</span> : title}
                </h3>
              </div>
            ))}
          </div>

          {/* Venue QR */}
          <div className="mt-12 flex flex-col items-center">
            <a
              href={ev.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[#F5EBA3]/50 bg-white p-2.5 shadow-md"
            >
              <img src={ev.qrUrl} alt="Central Park Banquet QR code" className="h-28 w-28 object-contain" />
            </a>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-[10.5px] font-bold uppercase tracking-[0.18em] ${
                  dayMode ? 'bg-[#3B2E52] text-[#F5EBA3]' : 'bg-[#F5EBA3] text-[#2A1F3D]'
                }`}
              >
                <MapPin className="h-3.5 w-3.5" /> Directions
              </a>
              <a
                href={googleCalendarUrl(ev)}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-[10.5px] font-bold uppercase tracking-[0.18em] ${
                  dayMode ? 'border-[#3B2E52]/40 text-[#3B2E52]' : 'border-[#F5EBA3]/50 text-[#F5EBA3]'
                }`}
              >
                <CalendarPlus className="h-3.5 w-3.5" /> Calendar
              </a>
            </div>
          </div>
        </div>
      </section>

      <ScallopEdge topColor={dayMode ? '#E8DEC9' : '#3B2E52'} bottomColor="#F5EBA3" />

      {/* 4. BUTTERCREAM YELLOW FOOTER & COUNTDOWN */}
      <footer className="bg-[#F5EBA3] px-6 pb-24 pt-16 text-center text-[#321A48]">
        <div className="mx-auto max-w-[440px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#5B3B75]">
            Counting Down
          </p>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {[
              [t.days, 'Days'],
              [t.hours, 'Hrs'],
              [t.mins, 'Min'],
              [t.secs, 'Sec'],
            ].map(([val, lbl]) => (
              <div key={lbl} className="rounded-xl border border-[#321A48]/20 bg-[#FCF6CE] py-3">
                <p className="font-aboreto text-2xl font-bold">{String(val).padStart(2, '0')}</p>
                <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.18em] opacity-70">{lbl}</p>
              </div>
            ))}
          </div>
          <p className="font-aboreto mt-10 text-2xl tracking-[0.1em]">Priya &amp; Akash</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] opacity-75">
            #PriyaWedsAkash · 11 February 2027 · Central Park Banquet
          </p>
          <button
            type="button"
            onClick={() => downloadWeddingIcs()}
            className="mt-5 rounded-full border border-[#321A48]/35 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Download .ics
          </button>
        </div>
      </footer>
    </div>
  );
}
