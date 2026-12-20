import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, CalendarPlus, Sparkles, Volume2, VolumeX, Share2, MailOpen, Sun, Moon } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import { copyText, toast } from '../utils/toast';
import { MarigoldToran, GoldenMandala } from './RoyalOrnaments';
import GoldHeartsReveal from './GoldHeartsReveal';
import PhotoBooth from './PhotoBooth';
import TypewriterBlessing from './TypewriterBlessing';

const EASE = [0.22, 1, 0.36, 1];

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

const EVENING_STEPS = [
  {
    num: '01',
    time: '8:00 PM',
    title: 'Baraat & Welcome',
    hi: 'बारात एवं स्वागत',
    detail: 'Joyful arrival with dhol beats, music, and celebration at Central Park Banquet.',
    swatches: ['#DF8A28', '#B88D3E', '#641220'],
  },
  {
    num: '02',
    time: 'Following Baraat',
    title: 'Varmala & Feast',
    hi: 'वरमाला एवं प्रीतिभोज',
    detail: 'Garland exchange under soft fairy lights followed by a warm winter dinner.',
    swatches: ['#E8B7BD', '#641220', '#DFC180'],
  },
  {
    num: '03',
    time: 'As per Muhurat',
    title: 'Saat Pheras',
    hi: 'पावन सात फेरे',
    detail: 'Seven sacred vows around the holy Agni with blessings from elders and family.',
    swatches: ['#FDF6EE', '#B88D3E', '#5E1220'],
  },
];

export default function RoyalPunjabiInvite({ musicPlaying, onToggleMusic, onReplayDoors }) {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const t = useCountdown(WEDDING_DATA.couple.ceremonyISO);
  const [nightMode, setNightMode] = useState(false);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });
  const threadScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Priya & Akash — Shubh Vivah',
          text: 'Join Priya & Akash on Thursday, 11 February 2027 at Central Park Banquet, Faridabad. Baraat at 8:00 PM. #PriyaWedsAkash',
          url: window.location.href,
        });
      } else {
        await copyText(window.location.href);
        toast('Invitation link copied!');
      }
    } catch {
      /* cancelled */
    }
  };

  return (
    <div className="bg-peach-paper relative mx-auto min-h-screen w-full max-w-[540px] overflow-hidden border-x border-[#DFC180]/45 shadow-[0_0_70px_-20px_rgba(94,18,32,0.18)]">
      {/* ================================================================= */}
      {/* 1. LUMINOUS BLUSH-PEACH HERO (WITH DAY / NIGHT SKY TOGGLE)        */}
      {/* ================================================================= */}
      <header
        className={`relative flex min-h-[100svh] flex-col items-center justify-between px-5 pb-10 pt-0 text-center transition-colors duration-700 ${
          nightMode
            ? 'bg-gradient-to-b from-[#2B1018] via-[#4A1421] to-[#5E1220] text-[#FDF6EE]'
            : 'bg-peach-paper text-[#3B171D]'
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
          <MarigoldToran />
        </div>

        {/* Faint rotating mandala behind names */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <GoldenMandala className="h-[380px] w-[380px]" opacity={nightMode ? 0.24 : 0.22} />
        </div>

        {/* Delicate floating butterfly accent */}
        <svg
          viewBox="0 0 36 28"
          className="butterfly-float pointer-events-none absolute right-7 top-28 z-20 h-6 w-7 text-[#C8932B] opacity-75"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18 14 C10 2 0 4 2 14 C4 20 12 20 18 14 Z M18 14 C26 2 36 4 34 14 C32 20 24 20 18 14 Z" />
          <path d="M18 15 C13 18 9 25 14 26 C17 26 18 20 18 15 Z M18 15 C23 18 27 25 22 26 C19 26 18 20 18 15 Z" opacity="0.7" />
        </svg>

        {/* Top Bar: Day/Night + Language */}
        <div className="relative z-20 mt-14 flex w-full items-center justify-between">
          <button
            type="button"
            onClick={() => setNightMode((n) => !n)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-jost text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition ${
              nightMode
                ? 'border-[#DFC180]/60 bg-black/25 text-[#FDF6EE]'
                : 'border-[#B88D3E]/45 bg-white/70 text-[#5E1220]'
            }`}
          >
            {nightMode ? <Sun className="h-3 w-3 text-[#DFC180]" /> : <Moon className="h-3 w-3 text-[#B88D3E]" />}
            {nightMode ? 'Day' : 'Night'}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className={`rounded-full border px-3 py-1 font-jost text-[10px] font-medium tracking-[0.14em] backdrop-blur-sm transition ${
              nightMode
                ? 'border-[#DFC180]/60 bg-black/25 text-[#FDF6EE]'
                : 'border-[#B88D3E]/45 bg-white/70 text-[#5E1220]'
            }`}
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </div>

        {/* Centered Editorial Invitation Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative z-10 my-auto w-full px-3 py-8"
        >
          <p className={`font-hindi text-xs font-medium tracking-[0.18em] ${nightMode ? 'text-[#DFC180]' : 'text-[#9C7228]'}`}>
            ॥ श्री गणेशाय नमः ॥
          </p>

          <p className={`mt-3 font-jost text-[10px] uppercase tracking-[0.3em] ${nightMode ? 'text-[#FDF6EE]/75' : 'text-[#8A6D4A]'}`}>
            {lang === 'hi' ? 'शुभ विवाह निमंत्रण' : 'Together With Their Families'}
          </p>

          {GUEST.name && (
            <p className={`mt-2 font-satisfy text-2xl ${nightMode ? 'text-[#F4DCA0]' : 'text-[#641220]'}`}>
              {lang === 'hi' ? `प्रिय ${GUEST.name},` : `Dearest ${GUEST.name},`}
            </p>
          )}

          <h1 className={`font-italiana mt-5 text-[clamp(3.3rem,14vw,4.9rem)] leading-[0.95] tracking-[0.04em] ${nightMode ? 'text-gold-foil' : 'text-[#5E1220]'}`}>
            {WEDDING_DATA.couple.bride}
          </h1>
          <span className={`font-satisfy my-1 block text-3xl ${nightMode ? 'text-[#DFC180]' : 'text-[#B88D3E]'}`}>
            weds
          </span>
          <h1 className={`font-italiana text-[clamp(3.3rem,14vw,4.9rem)] leading-[0.95] tracking-[0.04em] ${nightMode ? 'text-gold-foil' : 'text-[#5E1220]'}`}>
            {WEDDING_DATA.couple.groom}
          </h1>

          <p className={`mt-3 font-hindi text-sm font-medium ${nightMode ? 'text-[#DFC180]' : 'text-[#8A6D4A]'}`}>
            प्रिया एवं आकाश
          </p>

          <div className="mx-auto my-5 h-px w-20 bg-[#B88D3E]/55" />

          <p className="font-jost text-[11px] font-medium uppercase tracking-[0.26em]">
            Thursday, 11 February 2027
          </p>
          <p className={`mt-1 font-serif text-lg italic ${nightMode ? 'text-[#DFC180]' : 'text-[#6E4A4E]'}`}>
            Central Park Banquet, Faridabad
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={ev.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-maroon inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.22em]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#DFC180]" /> Directions
            </a>
            <a
              href={googleCalendarUrl(ev)}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-outline inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.2em]"
            >
              <CalendarPlus className="h-3.5 w-3.5" /> Save Date
            </a>
          </div>
        </motion.div>

        {/* Clean Countdown Strip */}
        <div
          className={`relative z-10 grid w-full max-w-[340px] grid-cols-4 gap-2 rounded-2xl border px-3 py-3 backdrop-blur-sm ${
            nightMode
              ? 'border-[#DFC180]/40 bg-black/25 text-[#FDF6EE]'
              : 'border-[#DFC180]/70 bg-white/75 text-[#5E1220]'
          }`}
        >
          {[
            [t.days, lang === 'hi' ? 'दिन' : 'Days'],
            [t.hours, lang === 'hi' ? 'घंटे' : 'Hrs'],
            [t.mins, lang === 'hi' ? 'मिनट' : 'Min'],
            [t.secs, lang === 'hi' ? 'से.' : 'Sec'],
          ].map(([val, lbl]) => (
            <div key={lbl}>
              <p className="font-italiana text-2xl leading-none sm:text-3xl">
                {String(val).padStart(2, '0')}
              </p>
              <p className="mt-1 font-jost text-[8.5px] uppercase tracking-[0.2em] opacity-70">
                {lbl}
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* ================================================================= */}
      {/* 2. BLESSINGS & TWO FAMILIES (TYPEWRITER QUOTE)                    */}
      {/* ================================================================= */}
      <section className="px-5 py-14 text-center">
        <div className="card-stationery rounded-t-[6rem] rounded-b-2xl px-6 py-10">
          <p className="font-hindi text-[13px] leading-relaxed text-[#9C7228]">
            वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
            <br />
            निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
          </p>

          <div className="mx-auto my-6 h-px w-20 bg-[#DFC180]/70" />

          <TypewriterBlessing />

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#DFC180]/50 pt-7">
            <div>
              <p className="font-jost text-[9px] font-medium uppercase tracking-[0.22em] text-[#8A6D4A]">
                {lang === 'hi' ? 'वधू पक्ष' : 'Bride’s Side'}
              </p>
              <p className="font-satisfy mt-1 text-3xl text-[#5E1220]">Priya</p>
              <p className="font-serif text-base italic text-[#6E4A4E]">Jaipur</p>
            </div>
            <div className="border-l border-[#DFC180]/45">
              <p className="font-jost text-[9px] font-medium uppercase tracking-[0.22em] text-[#8A6D4A]">
                {lang === 'hi' ? 'वर पक्ष' : 'Groom’s Side'}
              </p>
              <p className="font-satisfy mt-1 text-3xl text-[#5E1220]">Akash</p>
              <p className="font-serif text-base italic text-[#6E4A4E]">Delhi-NCR</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. SIGNATURE DEEP MAROON BAND: 3 GOLDEN HEART REVEALS             */}
      {/* ================================================================= */}
      <section className="bg-oxblood px-5 py-16 text-center text-[#FDF6EE]">
        <GoldHeartsReveal />
      </section>

      {/* ================================================================= */}
      {/* 4. INTERACTIVE PRINTABLE PHOTO BOOTH                              */}
      {/* ================================================================= */}
      <section className="px-5 py-16 text-center">
        <PhotoBooth />
      </section>

      {/* ================================================================= */}
      {/* 5. SCROLL-DRAWN GOLDEN TIMELINE THREAD (NO MILNI)                 */}
      {/* ================================================================= */}
      <section id="schedule" className="bg-[#F6E9DC]/75 px-5 py-16 text-center">
        <p className="font-jost text-[10px] font-medium uppercase tracking-[0.28em] text-[#9C7228]">
          Thursday, 11 February 2027
        </p>
        <h2 className="font-satisfy mt-1 text-4xl text-[#5E1220]">
          {lang === 'hi' ? <span className="font-hindi">संध्या कार्यक्रम</span> : 'Order of the Day'}
        </h2>

        <div ref={timelineRef} className="relative mx-auto mt-10 max-w-[430px] pl-8 text-left">
          <span className="absolute bottom-6 left-2.5 top-4 w-[1.5px] bg-[#DFC180]/45" aria-hidden="true" />
          <motion.span
            style={{ scaleY: threadScale, transformOrigin: 'top' }}
            className="absolute bottom-6 left-2.5 top-4 w-[1.5px] bg-[#5E1220]"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {EVENING_STEPS.map((m, i) => (
              <motion.div
                key={m.num}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
                className="card-stationery relative rounded-2xl px-5 py-5"
              >
                <span className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#FFFBF6] bg-[#5E1220] shadow" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-jost text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#9C7228]">
                    {m.num} · {m.time}
                  </span>
                  <span className="flex items-center gap-1" title="Dress code inspiration">
                    {m.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </div>

                <h3 className="font-italiana mt-2 text-2xl text-[#5E1220]">
                  {lang === 'hi' ? <span className="font-hindi">{m.hi}</span> : m.title}
                </h3>
                <p className="mt-1 font-serif text-base italic leading-relaxed text-[#6E4A4E]">
                  {m.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. VENUE + SCANNABLE QR + FOOTER                                  */}
      {/* ================================================================= */}
      <section id="venue" className="px-5 pb-28 pt-16 text-center">
        <div className="card-stationery rounded-2xl px-6 py-10">
          <p className="font-jost text-[10px] font-medium uppercase tracking-[0.28em] text-[#9C7228]">
            The Venue
          </p>
          <h2 className="font-italiana mt-2 text-3xl text-[#5E1220]">
            Central Park Banquet
          </h2>
          <p className="mt-1 font-serif text-lg italic text-[#6E4A4E]">
            Faridabad, Delhi-NCR · Baraat 8:00 PM
          </p>

          <div className="mt-6 flex flex-col items-center">
            <a
              href={ev.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#DFC180] bg-white p-2.5 shadow-sm transition-transform hover:scale-[1.03]"
            >
              <img src={ev.qrUrl} alt="Venue QR code" className="h-32 w-32 object-contain" />
            </a>
            <p className="mt-2 font-jost text-[9.5px] uppercase tracking-[0.22em] text-[#8A6D4A]">
              Tap or Scan for Google Maps
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <a
              href={ev.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-maroon inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.2em]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#DFC180]" /> Directions
            </a>
            <button
              type="button"
              onClick={() => downloadWeddingIcs()}
              className="btn-gold-outline inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.18em]"
            >
              .ics
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="btn-gold-outline inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.18em]"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>
        </div>

        <footer className="mt-12">
          <p className="font-serif text-sm italic text-[#8A6D4A]">With love and blessings,</p>
          <p className="font-satisfy mt-1 text-5xl text-[#5E1220]">
            Priya &amp; Akash
          </p>
          <p className="mt-1 font-jost text-[10px] uppercase tracking-[0.24em] text-[#9C7228]">
            11 February 2027 · #PriyaWedsAkash
          </p>
          <button
            type="button"
            onClick={onReplayDoors}
            className="btn-gold-outline mt-5 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-5 py-1.5 font-jost text-[10px] font-medium uppercase tracking-[0.18em]"
          >
            <MailOpen className="h-3.5 w-3.5 text-[#B88D3E]" /> Replay Envelope
          </button>
        </footer>
      </section>

      {/* Luminous Ivory & Maroon Mobile Bottom Dock */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2"
      >
        <div className="mx-auto flex max-w-[420px] items-center justify-between gap-1 rounded-full border border-[#DFC180] bg-[#FFFBF6]/95 p-1.5 shadow-[0_12px_32px_rgba(94,18,32,0.2)] backdrop-blur-md">
          <a href="#schedule" className="flex min-h-[40px] flex-1 flex-col items-center justify-center rounded-full font-jost text-[9px] font-medium uppercase tracking-[0.12em] text-[#5E1220]">
            <Sparkles className="h-3.5 w-3.5 text-[#B88D3E]" />
            Events
          </a>
          <a href="#venue" className="flex min-h-[40px] flex-1 flex-col items-center justify-center rounded-full font-jost text-[9px] font-medium uppercase tracking-[0.12em] text-[#5E1220]">
            <MapPin className="h-3.5 w-3.5 text-[#B88D3E]" />
            Venue
          </a>
          <button
            type="button"
            onClick={onReplayDoors}
            className="btn-maroon flex min-h-[40px] flex-1 flex-col items-center justify-center rounded-full font-jost text-[9px] font-medium uppercase tracking-[0.12em]"
          >
            <MailOpen className="h-3.5 w-3.5 text-[#DFC180]" />
            Card
          </button>
          <button
            type="button"
            onClick={onToggleMusic}
            className="flex min-h-[40px] flex-1 flex-col items-center justify-center rounded-full font-jost text-[9px] font-medium uppercase tracking-[0.12em] text-[#5E1220]"
          >
            {musicPlaying ? (
              <Volume2 className="h-3.5 w-3.5 text-[#5E1220]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#8A6D4A]" />
            )}
            {musicPlaying ? 'On' : 'Music'}
          </button>
        </div>
      </nav>
    </div>
  );
}
