import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { useLang } from '../context/LangContext';
import { PatrikaCrest } from './HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];

export default function EditorialHero() {
  const { lang, toggleLang } = useLang();
  const ev = WEDDING_DATA.events[0];
  const heroRef = useRef(null);

  // Silky scroll-linked parallax on the courtyard photograph
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <header
      ref={heroRef}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#1E1916] text-alabaster"
    >
      {/* Full-bleed golden-hour Jaipur sandstone courtyard photograph with parallax */}
      <motion.img
        src="./images/hero-courtyard.jpg"
        alt="Sunlit Jaipur sandstone archway with fresh marigold and jasmine garlands"
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.09, opacity: 0.65 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Cinematic scrim balanced for bright sunlit top & legible mobile bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(24,19,16,0.52) 0%, rgba(24,19,16,0.16) 40%, rgba(24,19,16,0.74) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Minimal Top Navigation — airy on mobile, editorial on desktop */}
      <div className="relative z-10 mx-auto flex max-w-[1320px] items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-12 sm:pt-8">
        <a
          href="#top"
          className="font-serif text-base tracking-[0.26em] text-alabaster/95 uppercase sm:text-lg"
        >
          P &amp; A
        </a>

        <nav className="flex items-center gap-6 sm:gap-9" aria-label="Primary">
          <a
            href="#invitation"
            className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/85 transition-opacity hover:opacity-100 sm:inline"
          >
            {lang === 'hi' ? 'निमंत्रण' : 'Invitation'}
          </a>
          <a
            href="#families"
            className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/85 transition-opacity hover:opacity-100 sm:inline"
          >
            {lang === 'hi' ? 'परिवार' : 'Families'}
          </a>
          <a
            href="#evening"
            className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/85 transition-opacity hover:opacity-100 sm:inline"
          >
            {lang === 'hi' ? 'कार्यक्रम' : 'Evening'}
          </a>
          <a
            href="#venue"
            className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/85 transition-opacity hover:opacity-100 sm:inline"
          >
            {lang === 'hi' ? 'स्थल' : 'Venue'}
          </a>
          <button
            type="button"
            onClick={toggleLang}
            className="min-h-[36px] border-b border-alabaster/55 pb-0.5 text-[11px] font-medium tracking-[0.16em] text-alabaster transition hover:border-alabaster"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </nav>
      </div>

      {/* Bottom-Anchored Editorial Masthead */}
      <motion.div
        id="top"
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex h-[calc(100%-74px)] flex-col justify-end px-5 pb-9 sm:h-[calc(100%-92px)] sm:px-12 sm:pb-14"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
          >
            <div className="flex items-center gap-3">
              <p className="font-hindi text-[13px] tracking-[0.14em] text-[#E5CFA2] sm:text-base">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <PatrikaCrest className="h-6 w-14 text-[#E5CFA2]/85 sm:h-7 sm:w-16" />
            </div>

            {GUEST.name && (
              <p className="mt-2 font-serif text-lg italic text-alabaster/90 sm:text-2xl">
                {lang === 'hi' ? `प्रिय ${GUEST.name},` : `For ${GUEST.name}`}
              </p>
            )}

            <h1 className="mt-3 overflow-hidden font-serif text-[clamp(3.3rem,14vw,8.6rem)] font-light leading-[0.88] tracking-[-0.02em] text-alabaster">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
                className="inline-block"
              >
                {WEDDING_DATA.couple.bride}
              </motion.span>{' '}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="italic text-[#E5CFA2]"
              >
                &amp;
              </motion.span>{' '}
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.34, ease: EASE }}
                className="inline-block"
              >
                {WEDDING_DATA.couple.groom}
              </motion.span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="mt-6 flex flex-col gap-4 border-t border-alabaster/30 pt-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between sm:pt-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/95">
                {lang === 'hi' ? 'गुरुवार, 11 फ़रवरी 2027' : 'Thursday, 11 February 2027'}
              </p>
              <span className="hidden h-px w-6 bg-alabaster/40 sm:inline-block" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster/85">
                Central Park Banquet, Faridabad
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end sm:gap-7">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-alabaster"
              >
                {lang === 'hi' ? 'रास्ता देखें' : 'Directions'}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <motion.a
                href="#invitation"
                aria-label="Scroll to invitation"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-alabaster/40 text-alabaster transition hover:border-alabaster hover:bg-alabaster/10"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
}
