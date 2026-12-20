import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  CalendarPlus,
  Sparkles,
  VolumeX,
  Share2,
  DoorOpen,
  Sun,
  Moon,
  Camera,
  Copy,
  Play,
  Pause,
  ChevronDown,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import { copyText, toast } from '../utils/toast';
import ShaadiMomentsInteractive, { playTempleBell } from './ShaadiMomentsInteractive';
import GoldFoilHearts from './GoldFoilHearts';
import PatrikaPhotoBooth from './PatrikaPhotoBooth';
import PatrikaTypewriter from './PatrikaTypewriter';
import BhangraDholOverlay from './BhangraDholOverlay';
import {
  CornerFiligree,
  JharokhaSkyScene,
  KalashEmblem,
  SacredDiya,
  GoldenButterfly,
  CentralParkPavilion,
  EventMiniScene,
} from './PatrikaArt';

const EASE = [0.22, 1, 0.36, 1];

let bellAudioCtx;
function playBellChime(freq = 860) {
  try {
    bellAudioCtx = bellAudioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = bellAudioCtx.currentTime;
    [freq, freq * 2].forEach((f, idx) => {
      const o = bellAudioCtx.createOscillator();
      const g = bellAudioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now);
      o.frequency.exponentialRampToValueAtTime(f * 0.52, now + 0.55);
      g.gain.setValueAtTime(0.13 / (idx + 1), now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      o.connect(g);
      g.connect(bellAudioCtx.destination);
      o.start(now);
      o.stop(now + 0.6);
    });
  } catch {
    /* ignore audio restriction */
  }
}

function BrassBell({ cord = 22, freq = 860 }) {
  const [ringKey, setRingKey] = useState(0);
  const ring = () => {
    setRingKey((k) => k + 1);
    playBellChime(freq);
    try { navigator.vibrate?.(16); } catch { /* ignore */ }
  };
  return (
    <button
      type="button"
      onClick={ring}
      aria-label="Ring brass bell"
      className="flex flex-col items-center focus:outline-none"
    >
      <span key={ringKey} className={`flex flex-col items-center ${ringKey > 0 ? 'bell-swinging' : ''}`}>
        <span className="w-[1.5px] bg-[#FFE299]" style={{ height: `${cord}px` }} />
        <svg viewBox="0 0 28 32" className="h-7 w-7 drop-shadow-md" fill="none">
          <path d="M14 2 C6 2 5 14 4 22 H24 C23 14 22 2 14 2 Z" fill="#FFE299" stroke="#9B2D16" strokeWidth="1" />
          <path d="M5 18 H23" stroke="#9B2D16" strokeWidth="1" opacity="0.65" />
          <circle cx="14" cy="25" r="3" fill="#9B2D16" />
          <line x1="14" y1="28" x2="14" y2="32" stroke="#FFE299" strokeWidth="1.2" />
        </svg>
      </span>
    </button>
  );
}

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
    num: 'I',
    kind: 'baraat',
    time: '8:00 PM',
    title: 'Baraat & Welcome',
    hi: 'बारात एवं स्वागत',
    detail: 'Joyful arrival with dhol beats, music, and dancing at Central Park Banquet.',
    swatches: [
      { hex: '#F29F18', name: 'Marigold' },
      { hex: '#FFE299', name: 'Butter Gold' },
      { hex: '#9B2D16', name: 'Vermilion' },
    ],
  },
  {
    num: 'II',
    kind: 'varmala',
    time: 'Following Baraat',
    title: 'Varmala & Royal Feast',
    hi: 'वरमाला एवं प्रीतिभोज',
    detail: 'Exchange of fragrant floral garlands followed by a celebratory winter dinner.',
    swatches: [
      { hex: '#C84B2A', name: 'Terracotta' },
      { hex: '#4B1018', name: 'Sindoor Wine' },
      { hex: '#FFE299', name: 'Zari Gold' },
    ],
  },
  {
    num: 'III',
    kind: 'pheras',
    time: 'As per Muhurat',
    title: 'Saat Pheras',
    hi: 'पावन सात फेरे',
    detail: 'Seven sacred Vedic vows around the holy Agni blessed by elders and family.',
    swatches: [
      { hex: '#FFF5DE', name: 'Warm Ivory' },
      { hex: '#FFE299', name: 'Champagne Gold' },
      { hex: '#4B1018', name: 'Royal Wine' },
    ],
  },
];

const DECK_CARDS = [
  {
    id: 'bride',
    kicker: 'Card 01 · The Bride',
    title: 'Priya',
    hindi: 'दो दिलों की नई शुरुआत',
    place: 'Grace & Warmth',
    line: 'A lifetime of tradition, radiance & effortless joy.',
    img: './images/moment-rings.jpg',
    alt: 'Bridal mehndi hands with gold bangles and marigold petals',
    bg: 'bg-[#FFF7E6] text-[#4B1018]',
    accent: 'text-[#9B2D16]',
    crestColor: '#9B2D16',
  },
  {
    id: 'groom',
    kicker: 'Card 02 · The Groom',
    title: 'Akash',
    hindi: 'ढोल, स्नेह एवं खुशियाँ',
    place: 'Laughter & Spirit',
    line: 'Big-hearted warmth, music & celebrations that last forever.',
    img: './images/moment-jaipur.jpg',
    alt: 'Sunlit Jaipur sandstone haveli courtyard archway',
    bg: 'bg-[#4B1018] text-[#FFF5DE]',
    accent: 'text-[#FFE299]',
    crestColor: '#FFE299',
  },
  {
    id: 'venue',
    kicker: 'Card 03 · Two Cultures, One Vow',
    title: '11 Feb 2027',
    hindi: 'शुभ विवाह',
    place: 'Central Park Banquet',
    line: 'Baraat at 8:00 PM · Faridabad',
    img: './images/moment-mandap.jpg',
    alt: 'Glowing evening Hindu wedding mandap under twilight sky',
    bg: 'bg-[#9E2D20] text-[#FFF5DE]',
    accent: 'text-[#FFE299]',
    crestColor: '#FFE299',
  },
];

const GALLERY_PHOTOS = [
  { src: './images/moment-varmala.jpg', alt: 'Couple holding hands beneath warm golden fairy lights', tilt: '-rotate-2' },
  { src: './images/moment-jaipur.jpg', alt: 'Jaipur sandstone archway adorned with marigold garlands', tilt: 'rotate-2' },
  { src: './images/moment-rings.jpg', alt: 'Mehndi bridal hands resting on warm cream silk', tilt: 'rotate-1' },
  { src: './images/moment-mandap.jpg', alt: 'Candlelit wedding mandap with sacred havan fire', tilt: '-rotate-1' },
];

const PETALS = [
  { left: '8%', dur: '14s', delay: '0s', dx: '20px', size: 8, color: '#FFE299' },
  { left: '24%', dur: '17s', delay: '3s', dx: '-18px', size: 7, color: '#F29F18' },
  { left: '66%', dur: '15s', delay: '2s', dx: '22px', size: 8, color: '#FFF5DE' },
  { left: '85%', dur: '18s', delay: '4s', dx: '-16px', size: 7, color: '#FFE299' },
];

const FIREFLIES = [
  { left: '10%', top: '18%', fx: '14px', fdur: '5.6s', fdelay: '0s' },
  { left: '26%', top: '42%', fx: '-12px', fdur: '7.1s', fdelay: '1.1s' },
  { left: '78%', top: '24%', fx: '16px', fdur: '6.2s', fdelay: '0.6s' },
  { left: '88%', top: '58%', fx: '-14px', fdur: '5.9s', fdelay: '1.8s' },
  { left: '46%', top: '14%', fx: '10px', fdur: '6.8s', fdelay: '0.3s' },
  { left: '18%', top: '76%', fx: '12px', fdur: '6.4s', fdelay: '2.2s' },
  { left: '68%', top: '72%', fx: '-10px', fdur: '7.4s', fdelay: '1.5s' },
];

export default function MaharajaPatrika({ entered = true, musicPlaying, onToggleMusic, onReplayDoors }) {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const t = useCountdown(WEDDING_DATA.couple.ceremonyISO);

  const [isNight, setIsNight] = useState(false);
  const [diyaLit, setDiyaLit] = useState(false);
  const [ribbonOpen, setRibbonOpen] = useState(false);
  const [deckIdx, setDeckIdx] = useState(0);
  const [activeSwatch, setActiveSwatch] = useState({});
  const [blessCount, setBlessCount] = useState(0);
  const [touring, setTouring] = useState(false);
  const tourRafRef = useRef(null);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });
  const threadScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const butterflyTop = useTransform(scrollYProgress, [0, 1], ['2%', '96%']);
  const butterflyX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-6, 8, -5, 7, 0]);

  /* Optional gentle auto-scroll tour (inspired by Ram Mandir Classic) */
  useEffect(() => {
    if (!touring) {
      if (tourRafRef.current) cancelAnimationFrame(tourRafRef.current);
      return;
    }
    const stopTour = () => setTouring(false);
    window.addEventListener('wheel', stopTour, { passive: true, once: true });
    window.addEventListener('touchstart', stopTour, { passive: true, once: true });

    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      window.scrollBy(0, dt * 0.095);
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        setTouring(false);
        return;
      }
      tourRafRef.current = requestAnimationFrame(step);
    };
    tourRafRef.current = requestAnimationFrame(step);

    return () => {
      if (tourRafRef.current) cancelAnimationFrame(tourRafRef.current);
      window.removeEventListener('wheel', stopTour);
      window.removeEventListener('touchstart', stopTour);
    };
  }, [touring]);

  const handleLightDiya = (e) => {
    const next = !diyaLit;
    setDiyaLit(next);
    playTempleBell();
    if (next) {
      const r = e?.currentTarget?.getBoundingClientRect?.();
      window.dispatchEvent(
        new CustomEvent('wedding-petal-burst', {
          detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined,
        })
      );
      toast(lang === 'hi' ? 'शुभ दीप प्रज्ज्वलित' : 'Sacred diya lit with blessings!');
    }
  };

  const handleCopyTag = async () => {
    await copyText('#PriyaWedsAkash');
    toast('Copied #PriyaWedsAkash!');
  };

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
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#260609]">
      {/* Subtle luxury desktop side mandalas flanking the 540px mobile-first invitation */}
      <div
        className="pointer-events-none fixed inset-0 hidden overflow-hidden md:block"
        style={{ clipPath: 'inset(0)', contain: 'paint' }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 30%, rgba(200,75,42,0.22) 0%, transparent 45%), radial-gradient(circle at 82% 70%, rgba(255,226,153,0.12) 0%, transparent 42%), #260609',
          }}
        />
        <svg viewBox="0 0 240 240" className="spin-slow absolute -left-40 top-1/4 h-[520px] w-[520px] text-[#FFE299] opacity-[0.07]" fill="none" stroke="currentColor" strokeWidth="0.7">
          <circle cx="120" cy="120" r="110" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="82" />
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d="M120 20 Q132 52 120 82 Q108 52 120 20 Z" transform={`rotate(${i * 22.5} 120 120)`} />
          ))}
        </svg>
        <svg viewBox="0 0 240 240" className="spin-slow absolute -right-40 bottom-12 h-[520px] w-[520px] text-[#FFE299] opacity-[0.07]" fill="none" stroke="currentColor" strokeWidth="0.7">
          <circle cx="120" cy="120" r="110" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="82" />
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d="M120 20 Q132 52 120 82 Q108 52 120 20 Z" transform={`rotate(${i * 22.5} 120 120)`} />
          ))}
        </svg>
      </div>

      {/* Main Mobile-First Maharaja Patrika Column */}
      <div className="relative z-10 mx-auto min-h-screen w-full max-w-[540px] overflow-x-clip border-x border-[#FFE299]/35 bg-[#4B1018] shadow-[0_0_90px_rgba(0,0,0,0.72)]">
        {/* Subtle drifting marigold & gold petals */}
        <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
          {PETALS.map((p, idx) => (
            <span
              key={idx}
              className="patrika-petal absolute -top-6 rounded-full opacity-0"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 0.65)}px`,
                backgroundColor: p.color,
                '--dur': p.dur,
                '--delay': p.delay,
                '--dx': p.dx,
              }}
            />
          ))}
        </div>

        {/* ================================================================= */}
        {/* 1. HERO: JHAROKHA DAY / NIGHT SKY · BRASS BELLS · SCALLOPED ARCH  */}
        {/* ================================================================= */}
        <header
          className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-4 pb-24 pt-0 text-center sm:px-5"
          style={{ clipPath: 'inset(0)', contain: 'layout paint' }}
        >
          <JharokhaSkyScene isNight={isNight} />

          {/* Interactive Hanging Brass Bells */}
          <div className="relative z-20 flex w-full max-w-[400px] items-start justify-around px-3">
            <BrassBell cord={14} freq={920} />
            <BrassBell cord={30} freq={780} />
            <BrassBell cord={22} freq={860} />
            <BrassBell cord={14} freq={980} />
          </div>

          {/* Control Strip: Hashtag · Day/Night Toggle · EN/हिंदी */}
          <div className="relative z-20 mt-1 flex w-full items-center justify-between gap-2 px-0.5">
            <button
              type="button"
              onClick={handleCopyTag}
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE299] drop-shadow transition hover:text-[#FFF5DE]"
            >
              #PriyaWedsAkash
            </button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsNight((n) => !n)}
                aria-label={isNight ? 'Switch to sunlit day sky' : 'Switch to starlit night sky'}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#FFE299]/75 bg-[#4B1018]/80 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#FFE299] shadow backdrop-blur-sm transition hover:bg-[#FFE299] hover:text-[#4B1018]"
              >
                {isNight ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
                {isNight ? 'Night' : 'Day'}
              </button>
              <button
                type="button"
                onClick={toggleLang}
                className="min-h-[32px] rounded-full border border-[#FFE299]/75 bg-[#4B1018]/80 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#FFF5DE] shadow backdrop-blur-sm transition hover:bg-[#FFE299] hover:text-[#4B1018]"
              >
                {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
            </div>
          </div>

          {/* Scalloped Jaipur Arch Framing the Names */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="arch-patrika relative z-10 my-2.5 flex w-full flex-col items-center overflow-hidden rounded-t-[9rem] rounded-b-2xl px-4 pb-6 pt-9 backdrop-blur-[2px] sm:px-6"
          >
            <CornerFiligree className="absolute bottom-2.5 left-2.5 -rotate-90 opacity-75" />
            <CornerFiligree className="absolute bottom-2.5 right-2.5 rotate-180 opacity-75" />

            <p className="font-hindi text-sm font-semibold tracking-[0.14em] text-[#FFE299]">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFF5DE]/90">
              {lang === 'hi' ? 'शुभ विवाह निमंत्रण' : 'Shubh Vivah'}
            </p>

            {GUEST.name && (
              <p className="mt-1.5 font-serif text-lg italic text-[#FFE299]">
                {lang === 'hi' ? `प्रिय ${GUEST.name},` : `Dearest ${GUEST.name},`}
              </p>
            )}

            <h1 className="font-yatra mt-2.5 text-[clamp(3.1rem,13.5vw,4.6rem)] leading-[0.92] text-[#FFF5DE] drop-shadow-[0_4px_12px_rgba(0,0,0,0.38)]">
              {WEDDING_DATA.couple.bride}
            </h1>
            <span className="font-serif my-0.5 block text-xl italic text-[#FFE299]">&amp;</span>
            <h1 className="font-yatra text-[clamp(3.1rem,13.5vw,4.6rem)] leading-[0.92] text-[#FFF5DE] drop-shadow-[0_4px_12px_rgba(0,0,0,0.38)]">
              {WEDDING_DATA.couple.groom}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-semibold text-[#FFE299]">
              प्रिया एवं आकाश
            </p>

            <div className="my-3 flex items-center gap-2 text-[#FFE299]/80">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFE299]" />
              <span className="text-[10px]">✦</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFE299]" />
            </div>

            <p className="font-serif text-[17px] italic leading-snug text-[#FFF5DE]/95">
              {lang === 'hi' ? 'दो संस्कृतियाँ · एक पावन संध्या' : 'Two Cultures · One Forever'}
            </p>
            <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
              Thursday, 11 February 2027
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[#FFF5DE]/90">
              Baraat · 8:00 PM · Central Park Banquet, Faridabad
            </p>

            <div className="mt-4 flex w-full max-w-[300px] items-center justify-center gap-2">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-patrika-gold foil-sweep relative inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.14em]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" /> Venue Map
              </a>
              <a
                href={googleCalendarUrl(ev)}
                target="_blank"
                rel="noreferrer"
                className="btn-patrika-outline inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em]"
              >
                <CalendarPlus className="h-3.5 w-3.5 shrink-0 text-[#FFE299]" /> Save Date
              </a>
            </div>
          </motion.div>

          {/* Sculpted Brass-Bezel Countdown */}
          <div className="relative z-10 w-full">
            <div className="grid w-full grid-cols-4 gap-2 rounded-2xl border border-[#FFE299]/65 bg-[#4B1018]/88 p-2.5 shadow-xl backdrop-blur-sm">
              {[
                [t.days, lang === 'hi' ? 'दिन' : 'Days'],
                [t.hours, lang === 'hi' ? 'घंटे' : 'Hrs'],
                [t.mins, lang === 'hi' ? 'मिनट' : 'Min'],
                [t.secs, lang === 'hi' ? 'से.' : 'Sec'],
              ].map(([val, lbl]) => (
                <div key={lbl} className="rounded-xl border border-[#FFE299]/20 bg-[#2B070B]/45 py-1.5">
                  <p className="font-yatra text-2xl leading-none text-[#FFE299]">
                    {String(val).padStart(2, '0')}
                  </p>
                  <p className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#FFF5DE]/75">
                    {lbl}
                  </p>
                </div>
              ))}
            </div>

            <motion.a
              href="#blessing"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              aria-label="Scroll to blessings"
              className="mt-3 inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#FFE299]/80"
            >
              Scroll to Unfold <ChevronDown className="h-3.5 w-3.5" />
            </motion.a>
          </div>
        </header>

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 2. WINE BAND: KALASH · SHLOKA · DIYA · TYPEWRITER · GOLD HEARTS   */}
        {/* ================================================================= */}
        <section
          id="blessing"
          className="bg-wine-band relative overflow-hidden px-6 py-16 text-center transition-colors duration-700"
        >
          {/* Radiant golden glow blooms when the sacred diya is lit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: diyaLit ? 1 : 0,
              background:
                'radial-gradient(circle at 50% 34%, rgba(255, 226, 153, 0.24) 0%, rgba(200, 75, 42, 0.14) 38%, transparent 72%)',
            }}
          />

          <div className="relative z-10">
            <KalashEmblem className="mx-auto h-24 w-24" />

            <p className="mt-3 font-hindi text-[14px] leading-relaxed text-[#FFE299]">
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
              <br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
            </p>

            {/* Live Typewriter Blessing */}
            <PatrikaTypewriter lang={lang} />

            {/* Interactive Sacred Diya Light Toggle */}
            <div className="mt-4 flex flex-col items-center">
              <button
                type="button"
                onClick={handleLightDiya}
                aria-label="Light the sacred diya"
                className="group flex flex-col items-center focus:outline-none"
              >
                <SacredDiya lit={diyaLit} className="h-16 w-24 transition-transform duration-300 group-hover:scale-105" />
                <span className="mt-1 rounded-full border border-[#FFE299]/55 bg-[#2B070B]/65 px-3.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#FFE299] transition group-hover:bg-[#FFE299] group-hover:text-[#4B1018]">
                  {diyaLit
                    ? lang === 'hi'
                      ? 'दीप प्रज्ज्वलित ✦'
                      : 'Diya Lit ✦'
                    : lang === 'hi'
                    ? 'दीप प्रज्ज्वलित करें'
                    : 'Tap to Light the Diya'}
                </span>
              </button>
            </div>

            <div className="mx-auto my-9 flex max-w-[220px] items-center gap-2 text-[#FFE299]/50">
              <span className="h-px flex-1 bg-current" />
              <span className="text-[10px]">✦</span>
              <span className="h-px flex-1 bg-current" />
            </div>

            {/* 3 REAL TOUCH-SCRATCHABLE METALLIC GOLD FOIL HEARTS */}
            <GoldFoilHearts lang={lang} />
          </div>
        </section>

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 3. WARM CREAM BAND: SWIPEABLE HEIRLOOM DECK + SILK RIBBON         */}
        {/* ================================================================= */}
        <section className="bg-cream-band px-6 py-16 text-center text-[#4B1018]">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9B2D16]">
            {lang === 'hi' ? 'दो परिवार · एक बंधन' : 'Two Traditions · One Bond'}
          </p>
          <h2 className="font-yatra mt-2 text-3xl text-[#4B1018]">
            The Heirloom Deck
          </h2>
          <p className="mt-1 font-serif text-base italic text-[#7B4A38]">
            Swipe or tap to flip through our cards
          </p>

          <div className="relative mx-auto mt-8 h-[356px] max-w-[324px]">
            {DECK_CARDS.map((card, i) => {
              const pos = (i - deckIdx + 3) % 3;
              const isFront = pos === 0;
              return (
                <motion.div
                  key={card.id}
                  drag={isFront ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 55) {
                      setDeckIdx((d) => (d + 1) % 3);
                      playBellChime(920);
                    }
                  }}
                  onClick={() => {
                    if (isFront) {
                      setDeckIdx((d) => (d + 1) % 3);
                      playBellChime(920);
                    }
                  }}
                  animate={
                    pos === 0
                      ? { y: 0, x: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 3 }
                      : pos === 1
                      ? { y: 15, x: 6, scale: 0.94, rotate: 4.5, opacity: 0.95, zIndex: 2 }
                      : { y: 27, x: -6, scale: 0.88, rotate: -4.5, opacity: 0.85, zIndex: 1 }
                  }
                  transition={{ duration: 0.48, ease: EASE }}
                  className={`absolute inset-0 flex cursor-pointer select-none flex-col items-center overflow-hidden rounded-2xl border-2 border-[#C59B38] p-3 text-center shadow-[0_22px_45px_-14px_rgba(75,16,24,0.42)] ${card.bg}`}
                >
                  <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#FFE299]/60">
                    <img src={card.img} alt={card.alt} className="h-full w-full object-cover" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-center px-3 py-2.5">
                    <p className={`text-[9px] font-bold uppercase tracking-[0.22em] ${card.accent}`}>
                      {card.kicker}
                    </p>
                    <h3 className="font-yatra mt-1.5 text-3xl leading-none">
                      {card.title}
                    </h3>
                    <p className={`mt-1 font-hindi text-xs font-semibold ${card.accent}`}>
                      {card.hindi}
                    </p>
                    <p className="mt-2 font-serif text-lg font-semibold italic leading-tight">{card.place}</p>
                    <p className="mt-0.5 text-[11px] opacity-85">{card.line}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-center gap-2">
            {DECK_CARDS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setDeckIdx(i)}
                aria-label={`Show card ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === deckIdx ? 'w-7 bg-[#C84B2A]' : 'w-2 bg-[#4B1018]/25'}`}
              />
            ))}
          </div>

          {/* Interactive Crimson Silk Ribbon Slide Keepsake */}
          <div className="mx-auto mt-10 max-w-[340px]">
            <div className="relative flex h-[112px] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#C59B38] bg-[#4B1018] px-5 text-center text-[#FFF5DE] shadow-xl">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#FFE299]">
                Share Your Moments
              </p>
              <p className="font-yatra mt-1 text-2xl text-[#FFF5DE]">
                #PriyaWedsAkash
              </p>
              <button
                type="button"
                onClick={handleCopyTag}
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFE299] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#4B1018]"
              >
                <Copy className="h-2.5 w-2.5" /> Copy Hashtag
              </button>

              <motion.button
                type="button"
                onClick={() => {
                  setRibbonOpen((o) => !o);
                  playBellChime(820);
                }}
                animate={{ x: ribbonOpen ? '102%' : '0%' }}
                transition={{ duration: 0.72, ease: EASE }}
                className="foil-sweep absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-r from-[#8E1C1A] via-[#B42A24] to-[#8E1C1A] text-[#FFE299] shadow-inner focus:outline-none"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE299] font-yatra text-sm">
                  P&amp;A
                </span>
                <span className="mt-1.5 text-[9.5px] font-bold uppercase tracking-[0.24em]">
                  Slide Silk Ribbon
                </span>
              </motion.button>
            </div>
            {ribbonOpen && (
              <button
                type="button"
                onClick={() => setRibbonOpen(false)}
                className="mt-2.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#9B2D16] underline underline-offset-4"
              >
                Tie Ribbon Again
              </button>
            )}
          </div>

          {/* 4-Photo Editorial Keepsake Strip (ready for real couple photos!) */}
          <div className="mx-auto mt-12 max-w-[420px]">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.28em] text-[#9B2D16]">
              {lang === 'hi' ? 'प्यारी झलकियाँ' : 'Captured Moments'}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3.5">
              {GALLERY_PHOTOS.map((ph) => (
                <div
                  key={ph.src}
                  className={`rounded-sm border border-[#C59B38]/65 bg-[#FFFBF0] p-1.5 shadow-[0_14px_26px_-12px_rgba(75,16,24,0.35)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] ${ph.tilt}`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#4B1018]">
                    <img
                      src={ph.src}
                      alt={ph.alt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 4. WINE BAND: INTERACTIVE SOUNDS & 6 SHAADI MOMENTS               */}
        {/* ================================================================= */}
        <ShaadiMomentsInteractive lang={lang} />

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 5. CREAM BAND: ORNATE PRINTABLE PHOTO BOOTH                       */}
        {/* ================================================================= */}
        <PatrikaPhotoBooth lang={lang} />

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 6. TERRACOTTA BAND: SCROLL-DRAWN THREAD + BUTTERFLY TIMELINE      */}
        {/* ================================================================= */}
        <section id="schedule" className="bg-patrika px-6 py-16 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFE299]">
            Thursday, 11 February 2027
          </p>
          <h2 className="font-yatra mt-2 text-3xl text-[#FFF5DE]">
            {lang === 'hi' ? <span className="font-hindi">संध्या कार्यक्रम</span> : 'Order of the Evening'}
          </h2>
          <p className="mt-1 font-serif text-base italic text-[#FFF5DE]/85">
            Tap any festive color dot to preview shade notes
          </p>

          <div ref={timelineRef} className="relative mx-auto mt-10 max-w-[440px] pl-9 text-left">
            {/* Background guide line */}
            <span className="absolute bottom-6 left-3 top-4 w-[2px] bg-[#FFE299]/30" aria-hidden="true" />
            {/* Scroll-drawn golden thread */}
            <motion.span
              style={{ scaleY: threadScale, transformOrigin: 'top' }}
              className="absolute bottom-6 left-3 top-4 w-[2.5px] bg-[#FFE299] shadow-[0_0_12px_rgba(255,226,153,0.7)]"
              aria-hidden="true"
            />
            {/* Scroll-tracking gilded butterfly */}
            <motion.div
              style={{ top: butterflyTop, x: butterflyX }}
              className="pointer-events-none absolute -left-0.5 z-20 -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
              aria-hidden="true"
            >
              <GoldenButterfly className="h-7 w-8" />
            </motion.div>

            <div className="space-y-5">
              {EVENING_STEPS.map((m, i) => (
                <motion.div
                  key={m.num}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                  className="arch-patrika relative rounded-2xl px-5 py-5"
                >
                  <span className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#FFF5DE] bg-[#FFE299] shadow-[0_0_10px_rgba(255,226,153,0.85)]" />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFE299]">
                        {m.num} · {m.time}
                      </span>
                      <h3 className="font-yatra mt-1.5 text-2xl leading-tight text-[#FFF5DE]">
                        {lang === 'hi' ? <span className="font-hindi">{m.hi}</span> : m.title}
                      </h3>
                    </div>
                    <EventMiniScene kind={m.kind} />
                  </div>

                  <p className="mt-2 font-serif text-base italic leading-relaxed text-[#FFF5DE]/90">
                    {m.detail}
                  </p>

                  {/* Interactive Dress-Code Swatch Dots */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#FFE299]/20 pt-3">
                    <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#FFE299]/75">
                      Palette:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {m.swatches.map((sw) => {
                        const selected = activeSwatch[m.num] === sw.name;
                        return (
                          <button
                            key={sw.hex}
                            type="button"
                            onClick={() => setActiveSwatch((prev) => ({ ...prev, [m.num]: sw.name }))}
                            aria-label={`Palette shade ${sw.name}`}
                            className={`h-4 w-4 rounded-full border transition-transform ${
                              selected ? 'scale-125 border-[#FFF5DE] ring-2 ring-[#FFE299]/65' : 'border-white/55 hover:scale-110'
                            }`}
                            style={{ backgroundColor: sw.hex }}
                          />
                        );
                      })}
                    </div>
                    <span className="ml-auto text-[9.5px] font-medium italic text-[#FFE299]">
                      {activeSwatch[m.num] || m.swatches[0].name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="phulkari-bar" aria-hidden="true" />

        {/* ================================================================= */}
        {/* 7. DEEP WINE BAND: ISOMETRIC PAVILION, FIREFLIES, QR & FOOTER     */}
        {/* ================================================================= */}
        <section id="venue" className="bg-wine-band relative overflow-hidden px-6 pb-32 pt-16 text-center">
          {/* Ambient fireflies */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {FIREFLIES.map((f, idx) => (
              <span
                key={idx}
                className="patrika-firefly absolute h-1.5 w-1.5 rounded-full bg-[#FFE299] shadow-[0_0_10px_#FFE299]"
                style={{
                  left: f.left,
                  top: f.top,
                  '--fx': f.fx,
                  '--fdur': f.fdur,
                  '--fdelay': f.fdelay,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFE299]">
              The Celebration Venue
            </p>
            <h2 className="font-yatra mt-2 text-3xl text-[#FFF5DE] sm:text-4xl">
              Central Park Banquet
            </h2>
            <p className="mt-1 font-serif text-xl italic text-[#FFE299]">
              Faridabad · Baraat 8:00 PM
            </p>

            {/* Custom Isometric Heritage Banquet Pavilion Art */}
            <div className="mx-auto mt-5 flex justify-center">
              <CentralParkPavilion className="w-full max-w-[390px] drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)]" />
            </div>

            {/* Real Scannable Venue QR Pass */}
            <div className="mt-5 flex flex-col items-center">
              <a
                href={ev.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="relative rounded-2xl border-2 border-[#FFE299] bg-[#FFFBF0] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.5)] transition-transform hover:scale-[1.03]"
              >
                <img
                  src={ev.qrUrl}
                  alt="Scannable QR code for Central Park Banquet, Faridabad"
                  className="h-32 w-32 object-contain"
                />
              </a>
              <p className="mt-2.5 text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#FFE299]/88">
                Tap or Scan for Google Maps
              </p>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-patrika-gold foil-sweep relative inline-flex min-h-[44px] items-center gap-1.5 overflow-hidden rounded-full px-5 py-2 text-[10.5px] uppercase tracking-[0.18em]"
              >
                <MapPin className="h-3.5 w-3.5" /> Directions
              </a>
              <a
                href={googleCalendarUrl(ev)}
                target="_blank"
                rel="noreferrer"
                className="btn-patrika-outline inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em]"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-[#FFE299]" /> Calendar
              </a>
              <button
                type="button"
                onClick={() => downloadWeddingIcs()}
                className="btn-patrika-outline inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em]"
              >
                .ics
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="btn-patrika-outline inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#FFE299]" /> Share
              </button>
            </div>

            <footer className="mt-14 border-t border-[#FFE299]/25 pt-10">
              {/* Interactive Flower Blessing Shower Finale */}
              <div className="mb-8 flex flex-col items-center">
                <button
                  type="button"
                  onClick={(e) => {
                    const next = blessCount + 1;
                    setBlessCount(next);
                    playTempleBell();
                    const r = e.currentTarget.getBoundingClientRect();
                    window.dispatchEvent(
                      new CustomEvent('wedding-petal-burst', {
                        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
                      })
                    );
                    if (next === 1) toast('Thank you for your warm blessings!');
                  }}
                  className="btn-patrika-gold foil-sweep relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-full px-6 py-2 text-[10.5px] uppercase tracking-[0.18em]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {lang === 'hi' ? 'पुष्प वर्षा व आशीर्वाद दें' : 'Shower Flowers & Blessings'}
                </button>
                {blessCount > 0 && (
                  <p className="mt-2 font-serif text-sm italic text-[#FFE299]">
                    {blessCount === 1
                      ? 'You sent 1 flower shower · Thank you!'
                      : `You sent ${blessCount} flower showers · Endless gratitude!`}
                  </p>
                )}
              </div>

              <p className="font-serif text-base italic text-[#FFE299]/92">
                With love and blessings,
              </p>
              <p className="font-yatra mt-1 text-4xl text-[#FFF5DE]">
                Priya &amp; Akash
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFE299]">
                11 February 2027 · #PriyaWedsAkash
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onReplayDoors}
                  className="btn-patrika-outline inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                >
                  <DoorOpen className="h-3.5 w-3.5 text-[#FFE299]" /> Replay Doors
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!touring) {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setTimeout(() => setTouring(true), 600);
                    } else {
                      setTouring(false);
                    }
                  }}
                  className="btn-patrika-outline inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                >
                  {touring ? <Pause className="h-3.5 w-3.5 text-[#FFE299]" /> : <Play className="h-3.5 w-3.5 text-[#FFE299]" />}
                  {touring ? 'Stop Tour' : 'Auto Tour'}
                </button>
              </div>
            </footer>
          </div>
        </section>

        {/* Always-fixed floating Flowers & Dhol buttons + Bhangra parade (only after doors open) */}
        <BhangraDholOverlay visible={entered} />

        {/* Sticky 5-Tab Gold-Trimmed Mobile Bottom Dock */}
        <nav
          aria-label="Quick navigation"
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2"
        >
          <div className="mx-auto flex max-w-[460px] items-center justify-between gap-1 rounded-full border-2 border-[#FFE299] bg-[#4B1018]/95 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <a href="#schedule" className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#FFF5DE] transition hover:text-[#FFE299]">
              <Sparkles className="h-3.5 w-3.5 text-[#FFE299]" />
              Events
            </a>
            <a href="#booth" className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#FFF5DE] transition hover:text-[#FFE299]">
              <Camera className="h-3.5 w-3.5 text-[#FFE299]" />
              Booth
            </a>
            <button
              type="button"
              onClick={onReplayDoors}
              className="btn-patrika-gold flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[8.5px] uppercase tracking-[0.1em]"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              Doors
            </button>
            <a href="#venue" className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#FFF5DE] transition hover:text-[#FFE299]">
              <MapPin className="h-3.5 w-3.5 text-[#FFE299]" />
              Venue
            </a>
            <button
              type="button"
              onClick={onToggleMusic}
              className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#FFF5DE] transition hover:text-[#FFE299]"
            >
              {musicPlaying ? (
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  <span className="eq-bar h-2 w-[2.5px] rounded-full bg-[#FFE299]" style={{ animationDelay: '0s' }} />
                  <span className="eq-bar h-3.5 w-[2.5px] rounded-full bg-[#FFE299]" style={{ animationDelay: '0.2s' }} />
                  <span className="eq-bar h-2.5 w-[2.5px] rounded-full bg-[#FFE299]" style={{ animationDelay: '0.4s' }} />
                </span>
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#FFE299]/65" />
              )}
              {musicPlaying ? 'On' : 'Music'}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
