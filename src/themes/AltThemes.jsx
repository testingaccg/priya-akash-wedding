import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarPlus, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import { PatrikaCrest, HeritageRule, JharokhaFrame } from '../components/HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];
const ev = WEDDING_DATA.events[0];

/* ========================================================================== */
/* THEME 2: PINK CITY POSTCARD — 50/50 Split Hero + Jaipur Sage Band          */
/* ========================================================================== */
export function PinkCityDesign({ onOpenPatrika }) {
  return (
    <div className="min-h-screen bg-[#FDFAF6] text-[#281A18]">
      {/* 50/50 Architectural Split Hero */}
      <header className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col justify-between px-6 py-8 sm:px-14 sm:py-12">
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg font-medium tracking-[0.14em] text-[#C74559]">
              P · A
            </span>
            <span className="border border-[#C74559]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C74559]">
              11 · 02 · 27
            </span>
          </div>

          <div className="my-12 lg:my-0">
            <p className="font-hindi text-sm text-[#C74559]">॥ श्री गणेशाय नमः ॥</p>
            <h1 className="mt-4 font-serif text-[clamp(3.2rem,9vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.02em] text-[#281A18]">
              Priya
              <br />
              <span className="italic font-normal text-[#C74559]">&amp;</span> Akash
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#745C5A]">
              From the sunlit warmth of Jaipur to the joyful heart of Delhi-NCR. Join us for our wedding evening in Faridabad.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <a href={ev.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.18em] text-[#C74559]">
                Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button type="button" onClick={onOpenPatrika} className="editorial-link text-xs font-semibold uppercase tracking-[0.18em] text-[#281A18]">
                Postcard Pass
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#C74559]/20 pt-5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#745C5A]">
            <span>Central Park Banquet</span>
            <span>Faridabad</span>
          </div>
        </div>

        <div className="relative min-h-[55svh] overflow-hidden bg-[#F7E8E8] lg:min-h-full">
          <motion.img
            src="./images/editorial-mandap.jpg"
            alt="Brass urli in sunlit sandstone alcove"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="h-full w-full object-cover"
          />
          {/* Postmark Stamp */}
          <div className="pointer-events-none absolute bottom-6 right-6 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-dashed border-[#FDFAF6]/80 bg-[#C74559]/85 text-center text-[#FDFAF6] backdrop-blur-sm">
            <span className="text-[8px] font-semibold uppercase tracking-[0.2em]">Jaipur</span>
            <span className="my-0.5 font-serif text-sm italic">to</span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.2em]">Faridabad</span>
          </div>
        </div>
      </header>

      {/* Sage Leaf Contrasting Itinerary Band */}
      <section className="bg-[#334A3C] px-6 py-20 text-[#FDFAF6] sm:px-14 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#E5CFA2]">
            Thursday, 11 February 2027
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
            The Evening Postcard
          </h2>
          <div className="mt-12 grid gap-8 border-t border-[#FDFAF6]/20 pt-10 sm:grid-cols-3">
            {[
              ['8:00 PM', 'Baraat & Welcome', 'Joyful Delhi-NCR arrival'],
              ['Following', 'Varmala & Dinner', 'Under the evening lights'],
              ['Muhurat', 'Saat Pheras', 'Seven sacred promises'],
            ].map(([time, title, sub]) => (
              <div key={title}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5CFA2]">{time}</p>
                <h3 className="mt-2 font-serif text-2xl">{title}</h3>
                <p className="mt-1 text-xs text-[#FDFAF6]/70">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venue & Warm Footer */}
      <section className="bg-[#F7E8E8] px-6 py-20 text-center sm:px-14">
        <PatrikaCrest className="mx-auto h-10 w-24 text-[#C74559]" />
        <h2 className="mt-5 font-serif text-4xl sm:text-6xl">Central Park Banquet</h2>
        <p className="mt-2 font-serif text-xl italic text-[#745C5A]">Faridabad, Delhi-NCR · Baraat at 8:00 PM</p>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <a href={ev.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#C74559]">
            <MapPin className="h-3.5 w-3.5" /> Google Maps
          </a>
          <a href={googleCalendarUrl(ev)} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#281A18]">
            <CalendarPlus className="h-3.5 w-3.5" /> Save to Calendar
          </a>
        </div>
      </section>
    </div>
  );
}

/* ========================================================================== */
/* THEME 3: CHAMPAGNE & NOIR — Dark Fashion-House Soirée                      */
/* ========================================================================== */
export function SoireeDesign({ onOpenPatrika }) {
  return (
    <div className="min-h-screen bg-[#0F0D0B] text-[#F5F2EC]">
      <header className="relative flex min-h-[100svh] flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between border-b border-[#C8A96A]/25 pb-5">
          <span className="font-serif text-sm tracking-[0.35em] text-[#C8A96A]">P &amp; A</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#F5F2EC]/65">
            Faridabad · 11 Feb 2027
          </span>
        </div>

        <div className="mx-auto my-10 grid w-full max-w-[1280px] items-center gap-10 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs tracking-[0.2em] text-[#C8A96A]">॥ श्री गणेशाय नमः ॥</p>
            <h1 className="mt-5 font-serif text-[clamp(3.6rem,11vw,8rem)] font-normal leading-[0.88] tracking-[0.04em] uppercase text-[#F5F2EC]">
              Priya
              <span className="block text-[0.42em] italic tracking-[0.2em] text-[#C8A96A] my-2">&amp;</span>
              Akash
            </h1>
            <p className="mt-7 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5F2EC]/65">
              Central Park Banquet · Faridabad · Baraat 8:00 PM
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-7 lg:justify-start">
              <a href={ev.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
                Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button type="button" onClick={onOpenPatrika} className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#F5F2EC]">
                Digital Invite Card
              </button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[360px] lg:col-span-5">
            <div className="border border-[#C8A96A]/45 p-3">
              <div className="aspect-[3/4] overflow-hidden">
                <img src="./images/editorial-diya.jpg" alt="Warm candlelit brass diya" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-[#C8A96A]/20 pt-5 text-[10px] uppercase tracking-[0.24em] text-[#F5F2EC]/55">
          <span>Jaipur × Delhi-NCR</span>
          <span>Thursday, 11 February 2027</span>
        </div>
      </header>

      <section className="border-t border-[#C8A96A]/20 bg-[#171411] px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A]">Evening Programme</p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">An Evening in Gold</h2>
              <div className="mt-8 aspect-[16/9] overflow-hidden border border-[#C8A96A]/25">
                <img src="./images/editorial-dinner.jpg" alt="Twilight dinner table" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="divide-y divide-[#C8A96A]/20 border-y border-[#C8A96A]/20 lg:col-span-7 lg:self-center">
              {[
                ['8:00 PM', 'Baraat & Arrival'],
                ['Following', 'Varmala & Dinner'],
                ['Muhurat', 'Saat Pheras'],
              ].map(([t, n]) => (
                <div key={n} className="flex items-baseline justify-between py-6">
                  <span className="font-serif text-2xl text-[#F5F2EC] sm:text-3xl">{n}</span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8A96A]">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 text-center">
            <a href={googleCalendarUrl(ev)} target="_blank" rel="noreferrer" className="editorial-link text-xs uppercase tracking-[0.22em] text-[#C8A96A]">
              <CalendarPlus className="h-3.5 w-3.5" /> Add to Calendar
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ========================================================================== */
/* THEME 4: HEIRLOOM LETTERPRESS — Ultra-Minimal Cotton Paper Folio           */
/* ========================================================================== */
export function LetterpressDesign({ onOpenPatrika }) {
  return (
    <div className="min-h-screen bg-[#F7F1E6] px-4 py-8 text-[#241F1B] sm:px-10 sm:py-12">
      <div className="mx-auto max-w-3xl border border-[#C48D2A]/50 bg-[#FBF7F0] p-2 shadow-sm sm:p-3">
        <div className="border border-[#C48D2A]/35 px-6 py-14 text-center sm:px-16 sm:py-20">
          <p className="font-hindi text-sm tracking-[0.14em] text-[#B86F14]">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <PatrikaCrest className="mx-auto mt-4 h-12 w-28 text-[#B86F14]" />

          <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.32em] text-[#766450]">
            Together with their families
          </p>

          <h1 className="mt-6 font-serif text-[clamp(3.2rem,10vw,5.4rem)] font-light leading-[0.98] text-[#241F1B]">
            Priya
            <span className="mx-3 italic text-[#B86F14]">&amp;</span>
            Akash
          </h1>

          <p className="mt-3 font-hindi text-base text-[#766450]">प्रिया एवं आकाश</p>

          <HeritageRule className="mx-auto my-10 max-w-xs" />

          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#241F1B]">
            Thursday, 11 February 2027
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#766450]">
            Baraat at Eight O’Clock in the Evening
          </p>

          <p className="mt-7 font-serif text-3xl italic text-[#B86F14] sm:text-4xl">
            Central Park Banquet
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#766450]">
            Faridabad, Delhi-NCR
          </p>

          <div className="mx-auto mt-12 max-w-md overflow-hidden border border-[#C48D2A]/30 p-2">
            <img src="./images/hero-courtyard.jpg" alt="Sunlit courtyard arch" className="aspect-[16/10] w-full object-cover" />
          </div>

          <div className="mt-12 grid gap-6 border-y border-[#C48D2A]/30 py-8 sm:grid-cols-2">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.26em] text-[#766450]">Bride’s Family</p>
              <p className="mt-1 font-serif text-2xl">Jaipur</p>
            </div>
            <div className="sm:border-l sm:border-[#C48D2A]/30">
              <p className="text-[9.5px] uppercase tracking-[0.26em] text-[#766450]">Groom’s Family</p>
              <p className="mt-1 font-serif text-2xl">Delhi-NCR</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-7">
            <a href={ev.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#B86F14]">
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button type="button" onClick={() => downloadWeddingIcs()} className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#241F1B]">
              Download .ics
            </button>
            <button type="button" onClick={onOpenPatrika} className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#766450]">
              Keepsake Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* THEME 5: CINEMA REEL — Film Poster & Horizontal Story Gallery              */
/* ========================================================================== */
export function CinemaDesign({ onOpenPatrika }) {
  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#2C1218]">
      <header className="mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-between px-5 py-7 sm:px-10 sm:py-10">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8A2434]">
          <span>A Family Celebration</span>
          <span>11 . 02 . 2027</span>
        </div>

        <div className="my-6">
          <JharokhaFrame>
            <div className="relative overflow-hidden bg-[#2C1218]">
              <img
                src="./images/editorial-dinner.jpg"
                alt="Twilight wedding still"
                className="aspect-[16/10] w-full object-cover opacity-90 sm:aspect-[21/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1218]/80 via-transparent to-transparent" />
              <h1 className="absolute inset-x-0 bottom-5 px-4 text-center font-serif text-[clamp(2.8rem,10vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.02em] text-[#F5EFE6] sm:bottom-8">
                Priya <span className="italic text-[#E5B874]">&amp;</span> Akash
              </h1>
            </div>
          </JharokhaFrame>
        </div>

        {/* Classic Movie Poster Credit Block */}
        <div className="border-t border-[#8A2434]/30 pt-5 text-center">
          <p className="font-hindi text-xs text-[#8A2434]">॥ श्री गणेशाय नमः ॥</p>
          <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#2C1218]/75">
            Presented by Both Families · Jaipur &amp; Delhi-NCR · Filmed at Central Park Banquet, Faridabad
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-7">
            <a href={ev.directionsUrl} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#8A2434]">
              Venue Map <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={googleCalendarUrl(ev)} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#2C1218]">
              <CalendarPlus className="h-3.5 w-3.5" /> Save Date
            </a>
            <button type="button" onClick={onOpenPatrika} className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#725258]">
              Invite Ticket
            </button>
          </div>
        </div>
      </header>

      {/* Filmstrip Gallery Band */}
      <section className="bg-[#3B141E] py-16 text-[#F5EFE6] sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E5B874]">
            Preview Frames
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ['./images/hero-courtyard.jpg', 'Act I · Jaipur Welcome'],
              ['./images/editorial-mandap.jpg', 'Act II · Sacred Evening'],
              ['./images/editorial-diya.jpg', 'Act III · Seven Vows'],
            ].map(([src, label]) => (
              <div key={label} className="border border-[#E5B874]/30 p-2">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={src} alt={label} className="h-full w-full object-cover" />
                </div>
                <p className="pt-3 text-center text-[10px] uppercase tracking-[0.22em] text-[#E5B874]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ========================================================================== */
/* THEME 6: JAIPUR INDIGO & TERRACOTTA — Hand-Block-Print Stepwell Editorial  */
/* ========================================================================== */
export function HaveliIndigoDesign({ onOpenPatrika }) {
  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#16324F]">
      {/* Top Indigo Block-Print Header Band */}
      <header className="relative overflow-hidden bg-[#16324F] text-[#FBF6EE]">
        {/* Subtle geometric stepwell diagonal lattice SVG */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="baori" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M24 0 L48 24 L24 48 L0 24 Z" fill="none" stroke="#FBF6EE" strokeWidth="1" />
              <circle cx="24" cy="24" r="3" fill="#C8553D" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#baori)" />
        </svg>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
          <div className="flex items-center justify-between border-b border-[#FBF6EE]/20 pb-5">
            <span className="font-serif text-lg tracking-[0.28em] text-[#FBF6EE]">P · A</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E9B178]">
              11 February 2027 · Faridabad
            </span>
          </div>

          <div className="my-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-hindi text-sm tracking-[0.14em] text-[#E9B178]">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="mt-4 font-serif text-[clamp(3.6rem,13vw,7.8rem)] font-light leading-[0.88] tracking-[-0.02em]"
              >
                Priya
                <span className="mx-3 italic text-[#C8553D]">&amp;</span>
                <br className="sm:hidden" />
                Akash
              </motion.h1>
              <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-[#FBF6EE]/80">
                Handcrafted warmth from Jaipur meeting the celebration of Delhi-NCR. Join us for our wedding evening at Central Park Banquet, Faridabad.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-7">
                <a
                  href={ev.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#C8553D] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FBF6EE] transition hover:bg-[#B24731]"
                >
                  Directions <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenPatrika}
                  className="editorial-link text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9B178]"
                >
                  Keepsake Card
                </button>
              </div>
            </div>

            {/* Scalloped Arch Photo Inset */}
            <div className="mx-auto w-full max-w-[340px] lg:col-span-5">
              <div className="rounded-t-[10rem] border border-[#E9B178]/50 p-2.5">
                <div className="overflow-hidden rounded-t-[9.5rem] aspect-[3/4]">
                  <img
                    src="./images/hero-courtyard.jpg"
                    alt="Sunlit Jaipur sandstone archway"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FBF6EE]/20 pt-5 text-[10px] uppercase tracking-[0.22em] text-[#FBF6EE]/65">
            <span>Baraat · 8:00 PM</span>
            <span>Central Park Banquet · Faridabad</span>
          </div>
        </div>
      </header>

      {/* Terracotta Accent Strip + Schedule on Warm Khadi */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 sm:px-12 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#C8553D]">
              Thursday, 11 February 2027
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#16324F] sm:text-5xl">
              Order of the Evening
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#16324F]/70">
              An intimate winter evening in Faridabad celebrating two Hindu families coming together.
            </p>

            {/* Real Scannable QR Code */}
            <div className="mt-8 flex items-center gap-4 border border-[#16324F]/15 bg-white p-3">
              <a href={ev.mapsUrl} target="_blank" rel="noreferrer" className="shrink-0">
                <img
                  src={ev.qrUrl}
                  alt="Scan QR code for Central Park Banquet"
                  className="h-20 w-20 object-contain"
                />
              </a>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8553D]">
                  Venue QR Code
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#16324F]">
                  Central Park Banquet
                </p>
                <p className="text-xs text-[#16324F]/65">Tap or scan for Google Maps</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#16324F]/15 border-y border-[#16324F]/15 lg:col-span-7 lg:self-center">
            {[
              ['8:00 PM', 'Baraat & Welcome', 'बारात एवं स्वागत'],
              ['Following Baraat', 'Varmala & Dinner', 'वरमाला एवं प्रीतिभोज'],
              ['As per Muhurat', 'Saat Pheras', 'पावन सात फेरे'],
            ].map(([time, title, hi]) => (
              <div key={title} className="flex flex-col justify-between gap-1 py-7 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-serif text-3xl text-[#16324F]">{title}</h3>
                  <p className="mt-1 font-hindi text-xs text-[#C8553D]">{hi}</p>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16324F]/65">
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-8">
          <a href={googleCalendarUrl(ev)} target="_blank" rel="noreferrer" className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#16324F]">
            <CalendarPlus className="h-3.5 w-3.5 text-[#C8553D]" /> Save to Google Calendar
          </a>
          <button type="button" onClick={() => downloadWeddingIcs()} className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#16324F]/75">
            Download .ics
          </button>
        </div>
      </section>

      <footer className="bg-[#C8553D] px-6 py-8 text-center text-[#FBF6EE]">
        <p className="font-serif text-2xl font-light">Priya &amp; Akash</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#FBF6EE]/80">
          11 February 2027 · Central Park Banquet, Faridabad · #PriyaWedsAkash
        </p>
      </footer>
    </div>
  );
}
