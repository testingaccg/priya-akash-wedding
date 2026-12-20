import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarPlus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import ScratchDateCard from '../components/ScratchDateCard';
import ScallopEdge from '../components/ScallopEdge';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Direction B — "Marbled Ochre & Midnight Indigo"
 * Warm Marbled Ochre + Stark Black Editorial → Real Gold-Foil Scratch Card → Midnight Indigo Venue & QR → Antique Parchment
 */
export default function DesignMarbledOchre() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const [dateRevealed, setDateRevealed] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#C9923A] text-[#11100E]">
      {/* 1. MARBLED OCHRE & STARK BLACK POSTER HERO */}
      <header className="tex-marbled-ochre flex min-h-[100svh] flex-col justify-between px-6 pb-14 pt-[max(1.5rem,env(safe-area-inset-top))]">
        <div className="mx-auto flex w-full max-w-[460px] items-center justify-between border-b border-[#11100E]/30 pb-4">
          <span className="font-aboreto text-xs font-bold tracking-[0.26em] text-[#11100E]">
            P · A
          </span>
          <button
            type="button"
            onClick={toggleLang}
            className="border border-[#11100E]/45 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#11100E] transition hover:bg-[#11100E] hover:text-[#F5EFE4]"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto my-auto w-full max-w-[460px] py-10 text-center"
        >
          <p className="font-hindi text-sm font-medium tracking-[0.12em] text-[#11100E]">
            ॥ श्री गणेशाय नमः ॥
          </p>

          {GUEST.name && (
            <p className="mt-3 font-serif text-xl italic text-[#11100E]/85">
              {lang === 'hi' ? `प्रिय ${GUEST.name},` : `For ${GUEST.name}`}
            </p>
          )}

          <h1 className="font-aboreto mt-5 text-[clamp(3rem,13vw,4.9rem)] leading-[0.94] tracking-[0.02em] text-[#11100E]">
            {WEDDING_DATA.couple.bride}
            <span className="my-2 block font-serif text-3xl italic font-normal text-[#11100E]/75">
              weds
            </span>
            {WEDDING_DATA.couple.groom}
          </h1>

          <p className="mt-4 font-hindi text-sm font-semibold text-[#11100E]/80">
            प्रिया एवं आकाश · जयपुर × दिल्ली-एनसीआर
          </p>

          {/* Real Interactive Gold Foil Scratch-to-Reveal Date */}
          <div className="mt-10">
            <ScratchDateCard onReveal={() => setDateRevealed(true)} />
          </div>

          {dateRevealed && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#11100E]"
            >
              Central Park Banquet · Faridabad
            </motion.p>
          )}
        </motion.div>

        <div className="mx-auto flex w-full max-w-[460px] items-center justify-between border-t border-[#11100E]/30 pt-4 text-[10px] font-bold uppercase tracking-[0.22em]">
          <span>Jaipur × Delhi-NCR</span>
          <span>Scroll ↓</span>
        </div>
      </header>

      {/* 2. DEEP MIDNIGHT INDIGO — EDITORIAL EVENING & VENUE */}
      <section className="bg-[#181534] px-6 py-20 text-[#F5EFE4]">
        <div className="mx-auto max-w-[460px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E5C97F]">
            {lang === 'hi' ? 'संध्या कार्यक्रम' : 'Order of the Evening'}
          </p>
          <h2 className="font-aboreto mt-2 text-3xl tracking-[0.05em] text-[#F5EFE4]">
            11 February 2027
          </h2>

          <div className="mt-10 divide-y divide-[#E5C97F]/25 border-y border-[#E5C97F]/25">
            {[
              ['I', '8:00 PM', 'Baraat & Welcome', 'बारात एवं स्वागत'],
              ['II', 'Following', 'Varmala & Dinner', 'वरमाला एवं प्रीतिभोज'],
              ['III', 'Muhurat', 'Saat Pheras', 'पावन सात फेरे'],
            ].map(([num, time, title, hi]) => (
              <div key={num} className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-3 py-6">
                <span className="font-serif text-lg italic text-[#E5C97F]">{num}</span>
                <div>
                  <h3 className="font-aboreto text-xl tracking-[0.04em]">
                    {lang === 'hi' ? <span className="font-hindi">{hi}</span> : title}
                  </h3>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C97F]">
                  {time}
                </span>
              </div>
            ))}
          </div>

          {/* Venue + Stark Brass Concentric Route & QR */}
          <div className="mt-14 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E5C97F]">
              Venue
            </p>
            <h3 className="font-aboreto mt-2 text-3xl">Central Park Banquet</h3>
            <p className="mt-1 font-serif text-lg italic text-[#F5EFE4]/75">
              Faridabad, Delhi-NCR
            </p>

            <div className="mt-8 flex items-center justify-center gap-6">
              <a
                href={ev.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#E5C97F]/60 bg-white p-2"
              >
                <img src={ev.qrUrl} alt="Venue QR code" className="h-24 w-24 object-contain" />
              </a>

              <div className="flex flex-col items-start gap-3 text-left">
                <a
                  href={ev.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#E5C97F] bg-[#E5C97F] px-5 py-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#181534]"
                >
                  Open Map <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={googleCalendarUrl(ev)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E5C97F]"
                >
                  <CalendarPlus className="h-3.5 w-3.5" /> Add to Calendar
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScallopEdge topColor="#181534" bottomColor="#F5EFE4" />

      {/* 3. ANTIQUE PARCHMENT CLOSING */}
      <footer className="bg-[#F5EFE4] px-6 pb-24 pt-16 text-center text-[#11100E]">
        <div className="mx-auto max-w-[440px]">
          <p className="font-serif text-2xl italic text-[#11100E]/85">
            “Your blessings mean everything as we begin our life together.”
          </p>
          <p className="font-aboreto mt-6 text-2xl tracking-[0.12em]">
            Priya &amp; Akash
          </p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#6A5A42]">
            #PriyaWedsAkash · 11 February 2027
          </p>
          <button
            type="button"
            onClick={() => downloadWeddingIcs()}
            className="mt-6 border border-[#11100E]/35 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition hover:bg-[#11100E] hover:text-[#F5EFE4]"
          >
            Download .ics Invite
          </button>
        </div>
      </footer>
    </div>
  );
}
