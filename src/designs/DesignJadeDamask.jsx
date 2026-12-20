import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarPlus, Camera } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import ScallopEdge from '../components/ScallopEdge';

const EASE = [0.22, 1, 0.36, 1];
const STARS = [
  { top: '8%', left: '12%', dur: '3.6s', delay: '0.2s' },
  { top: '14%', left: '78%', dur: '4.5s', delay: '1.1s' },
  { top: '24%', left: '26%', dur: '3.9s', delay: '0.6s' },
  { top: '19%', left: '54%', dur: '5.1s', delay: '1.8s' },
  { top: '32%', left: '88%', dur: '4.2s', delay: '0.4s' },
  { top: '38%', left: '8%', dur: '4.7s', delay: '1.4s' },
  { top: '12%', left: '42%', dur: '3.8s', delay: '2.0s' },
  { top: '29%', left: '66%', dur: '4.4s', delay: '0.8s' },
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
 * Direction A — "Jaipur Twilight & Jade Damask"
 * Midnight Slate-Blue → Emerald-Jade Damask → Sandstone Ochre Beveled Ovals → Dusty Mauve Concentric Route Target
 */
export default function DesignJadeDamask() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const t = useCountdown(WEDDING_DATA.couple.ceremonyISO);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1A3452]">
      {/* 1. MIDNIGHT SLATE-BLUE TWILIGHT HERO */}
      <header className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#13263E] via-[#1A3452] to-[#234866] px-6 pb-16 pt-[max(1.5rem,env(safe-area-inset-top))] text-center text-[#F4E7C1]">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star-twinkle pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#F5D08A]"
            style={{ top: s.top, left: s.left, '--dur': s.dur, '--delay': s.delay }}
            aria-hidden="true"
          />
        ))}
        {/* Subtle warm lantern glow horizon */}
        <div
          className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F59E0B 0%, #D97706 38%, transparent 72%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full max-w-[460px] items-center justify-between">
          <span className="font-aboreto text-xs tracking-[0.26em] text-[#E3C88B]">P · A</span>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-[#E3C88B]/45 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F4E7C1] transition hover:bg-[#E3C88B]/15"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative z-10 my-auto max-w-[420px] py-10"
        >
          <p className="font-hindi text-sm tracking-[0.12em] text-[#F5D08A]">
            ॥ श्री गणेशाय नमः ॥
          </p>

          {GUEST.name && (
            <p className="mt-3 font-serif text-xl italic text-[#F4E7C1]/90">
              {lang === 'hi' ? `प्रिय ${GUEST.name},` : `Dearest ${GUEST.name},`}
            </p>
          )}

          {/* Sculpted Arch Frame */}
          <div className="mt-6 rounded-t-[10rem] rounded-b-lg border border-[#E3C88B]/50 px-7 pb-10 pt-14 backdrop-blur-[2px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3C88B]/85">
              {lang === 'hi' ? 'शुभ विवाह' : 'The Wedding Of'}
            </p>
            <h1 className="font-aboreto mt-4 text-[clamp(2.4rem,10vw,3.8rem)] leading-[1.08] tracking-[0.06em] text-[#F8EED0]">
              {WEDDING_DATA.couple.bride}
              <span className="my-1 block font-serif text-2xl italic tracking-normal text-[#F59E0B]">
                &amp;
              </span>
              {WEDDING_DATA.couple.groom}
            </h1>
            <p className="mt-4 font-hindi text-sm text-[#E3C88B]">प्रिया एवं आकाश</p>
            <div className="mx-auto my-5 h-px w-20 bg-[#E3C88B]/45" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8EED0]">
              11 February 2027
            </p>
            <p className="mt-1 font-serif text-lg italic text-[#E3C88B]">
              Central Park Banquet, Faridabad
            </p>
          </div>
        </motion.div>

        <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3C88B]/80">
          Scroll to Explore
        </p>
      </header>

      <ScallopEdge topColor="#234866" bottomColor="#1F5B50" />

      {/* 2. EMERALD-JADE DAMASK — INVITATION & TWO FAMILIES */}
      <section className="tex-jade-damask px-6 py-20 text-center text-[#F7EFE0]">
        <div className="mx-auto max-w-[440px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3C88B]">
            {lang === 'hi' ? 'दो परिवार · एक उत्सव' : 'Two Cities · One Celebration'}
          </p>
          <h2 className="font-aboreto mt-3 text-3xl tracking-[0.06em] text-[#F8EED0]">
            Jaipur &amp; Delhi-NCR
          </h2>
          <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#F7EFE0]/90">
            {lang === 'hi'
              ? '“अपने परिवारों के स्नेह और आशीर्वाद के साथ हम आपको प्रिया और आकाश के शुभ विवाह में सादर आमंत्रित करते हैं।”'
              : '“Together with our families, we joyfully invite you to witness the union of Priya & Akash.”'}
          </p>

          {/* Clean Photo Slot (Zero AI art — ready for couple's real portrait!) */}
          <div className="mx-auto mt-10 max-w-[280px] rounded-t-[9rem] rounded-b-md border border-[#E3C88B]/60 p-2">
            <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-t-[8.5rem] rounded-b-sm bg-[#16423A] px-6 text-center">
              <Camera className="h-6 w-6 text-[#E3C88B]/70" aria-hidden="true" />
              <p className="mt-3 font-serif text-lg italic text-[#E3C88B]">
                Priya &amp; Akash
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#F7EFE0]/60">
                Portrait Frame
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E3C88B]/30 pt-7">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#E3C88B]">Bride’s Side</p>
              <p className="mt-1 font-serif text-2xl">Jaipur</p>
            </div>
            <div className="border-l border-[#E3C88B]/25">
              <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#E3C88B]">Groom’s Side</p>
              <p className="mt-1 font-serif text-2xl">Delhi-NCR</p>
            </div>
          </div>
        </div>
      </section>

      <ScallopEdge topColor="#1F5B50" bottomColor="#EAD3AA" />

      {/* 3. SANDSTONE OCHRE — BEVELED CREAM OVAL EVENT CARDS */}
      <section className="bg-[#EAD3AA] px-6 py-20 text-center text-[#1F3A35]">
        <div className="mx-auto max-w-[440px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6E5329]">
            Thursday, 11 February 2027
          </p>
          <h2 className="font-aboreto mt-2 text-3xl tracking-[0.06em] text-[#1A3452]">
            {lang === 'hi' ? 'विवाह कार्यक्रम' : 'Order of the Evening'}
          </h2>

          <div className="mt-10 space-y-6">
            {[
              { time: '8:00 PM', title: 'Baraat & Welcome', hi: 'बारात एवं स्वागत', note: 'Joyful arrival at Central Park Banquet' },
              { time: 'Following', title: 'Varmala & Dinner', hi: 'वरमाला एवं प्रीतिभोज', note: 'Garland exchange & evening feast' },
              { time: 'Muhurat', title: 'Saat Pheras', hi: 'पावन सात फेरे', note: 'Sacred vows around the holy Agni' },
            ].map((item) => (
              <div
                key={item.title}
                className="mx-auto rounded-[999px] border-2 border-[#1F5B50]/35 bg-[#F8F3E6] px-8 py-9 shadow-[inset_0_0_0_5px_#F8F3E6,inset_0_0_0_6px_rgba(196,154,75,0.45)]"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A6B22]">
                  {item.time}
                </p>
                <h3 className="font-aboreto mt-2 text-2xl tracking-[0.04em] text-[#1A3452]">
                  {lang === 'hi' ? <span className="font-hindi">{item.hi}</span> : item.title}
                </h3>
                <p className="mt-1.5 font-serif text-base italic text-[#4D5D58]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScallopEdge topColor="#EAD3AA" bottomColor="#6A3B54" />

      {/* 4. DUSTY MAUVE-ROSE — CONCENTRIC ROUTE TARGET, QR & COUNTDOWN */}
      <section className="bg-[#6A3B54] px-6 pb-24 pt-20 text-center text-[#F8EED0]">
        <div className="mx-auto max-w-[440px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F5D08A]">
            The Venue
          </p>
          <h2 className="font-aboreto mt-2 text-3xl tracking-[0.06em]">
            Central Park Banquet
          </h2>
          <p className="mt-1 font-serif text-xl italic text-[#F8EED0]/85">
            Faridabad, Delhi-NCR
          </p>

          {/* Concentric Ring Pulsing "See the Route" Target */}
          <div className="relative mx-auto my-10 flex h-36 w-36 items-center justify-center">
            <span className="concentric-pulse absolute inset-0 rounded-full border border-[#F5D08A]/55" aria-hidden="true" />
            <span className="absolute inset-3 rounded-full border border-[#F5D08A]/35" aria-hidden="true" />
            <a
              href={ev.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#F5D08A] text-[#3A1E2D] shadow-lg transition hover:scale-105"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.14em]">
                See Route
              </span>
            </a>
          </div>

          <a
            href={ev.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mx-auto inline-block rounded-lg border border-[#F5D08A]/50 bg-white p-2.5 shadow-md"
          >
            <img src={ev.qrUrl} alt="Venue QR code" className="h-28 w-28 object-contain" />
          </a>
          <p className="mt-2 text-[9.5px] uppercase tracking-[0.2em] text-[#F8EED0]/70">
            Scan for Google Maps
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={googleCalendarUrl(ev)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F5D08A]/60 px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F8EED0] transition hover:bg-[#F5D08A]/15"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-[#F5D08A]" /> Add to Calendar
            </a>
            <button
              type="button"
              onClick={() => downloadWeddingIcs()}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#F8EED0]/35 px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F8EED0]"
            >
              .ics File
            </button>
          </div>

          {/* Live Countdown */}
          <div className="mt-14 grid grid-cols-4 gap-2 border-t border-[#F5D08A]/25 pt-8">
            {[
              [t.days, 'Days'],
              [t.hours, 'Hrs'],
              [t.mins, 'Min'],
              [t.secs, 'Sec'],
            ].map(([val, lbl]) => (
              <div key={lbl}>
                <p className="font-aboreto text-2xl text-[#F5D08A] sm:text-3xl">
                  {String(val).padStart(2, '0')}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#F8EED0]/70">{lbl}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 font-serif text-lg italic text-[#F8EED0]/90">
            #PriyaWedsAkash · 11 February 2027
          </p>
        </div>
      </section>
    </div>
  );
}
