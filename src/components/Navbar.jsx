import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';
import { useLang } from '../context/LangContext';

export default function Navbar() {
  const { lang, toggleLang } = useLang();
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setVisible(latest > 260);
    });
  }, [scrollY]);

  const links =
    lang === 'hi'
      ? [
          { label: 'समारोह', href: '#celebrations' },
          { label: 'कहानी', href: '#story' },
          { label: 'स्थल', href: '#venue', icon: MapPin },
        ]
      : [
          { label: 'Wedding', href: '#celebrations' },
          { label: 'Story', href: '#story' },
          { label: 'Venue', href: '#venue', icon: MapPin },
        ];

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-sindoor via-marigold to-emeraldAccent"
      />

      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Sections"
            className="fixed left-0 right-0 top-[max(0.5rem,env(safe-area-inset-top))] z-30 mx-auto max-w-3xl px-2 sm:px-4"
          >
            <div className="flex items-center justify-between rounded-full border border-kansa/45 bg-ivory/[0.98] px-3 py-0.5 shadow-lg sm:px-5">
              <a
                href="#"
                onClick={() => soundEngine.playSoftTick?.()}
                className="flex min-h-[44px] shrink-0 items-center px-1"
                aria-label="Back to top"
              >
                <span className="font-serif text-sm font-bold tracking-widest text-sindoor sm:hidden">
                  {WEDDING_DATA.couple.monogram}
                </span>
                <span className="hidden font-script text-2xl text-sindoor sm:inline">
                  {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
                </span>
              </a>

              <div className="flex items-center gap-1 sm:gap-3">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => soundEngine.playSoftTick?.()}
                      className={`flex min-h-[44px] items-center gap-1 px-2 transition-colors hover:text-sindoor ${
                        lang === 'hi'
                          ? 'font-hindi text-xs font-semibold text-ink/85'
                          : 'font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/80 sm:text-[11px] sm:tracking-[0.18em]'
                      }`}
                    >
                      {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5 text-sindoor" />}
                      {link.label}
                    </a>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSoftTick?.();
                    toggleLang();
                  }}
                  aria-label={lang === 'en' ? 'Switch headings to Hindi' : 'Switch headings to English'}
                  className="ml-0.5 inline-flex min-h-[34px] items-center rounded-full border border-marigold/60 bg-cream px-2.5 font-sans text-[10px] font-semibold tracking-wider text-sindoor transition-colors hover:bg-sindoor hover:text-ivory sm:ml-1"
                >
                  {lang === 'en' ? 'हिंदी' : 'EN'}
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
