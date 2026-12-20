import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { useLang } from '../context/LangContext';
import { HeritageRule, JharokhaFrame } from './HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];

function useSimpleCountdown(iso) {
  const calc = () => {
    const diff = Math.max(0, new Date(iso).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      mins: Math.floor((diff / (1000 * 60)) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 30000);
    return () => clearInterval(id);
  }, [iso]);
  return t;
}

export default function EditorialInvitation({ onOpenPatrika }) {
  const { lang } = useLang();
  const countdown = useSimpleCountdown(WEDDING_DATA.couple.ceremonyISO);

  return (
    <section
      id="invitation"
      className="flex min-h-[100svh] items-center bg-alabaster py-16 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 sm:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Editorial Letter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: EASE }}
          className="lg:col-span-6"
        >
          <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-terracotta">
            {lang === 'hi' ? '०१ · निमंत्रण' : '01 · The Invitation'}
          </p>

          <h2 className="mt-4 font-serif text-[clamp(2.35rem,7.2vw,4.1rem)] font-light leading-[1.06] text-umber sm:mt-5">
            {lang === 'hi' ? (
              <span className="font-hindi leading-[1.28]">
                दो परिवार, एक शुभ संध्या।
              </span>
            ) : (
              <>
                Two families,
                <br />
                <span className="italic">one sunlit evening.</span>
              </>
            )}
          </h2>

          <p className="mt-6 max-w-lg text-[15px] font-light leading-[1.82] text-muted sm:mt-8 sm:text-base">
            {lang === 'hi'
              ? 'अपने परिवारों के आशीर्वाद के साथ, हम आपको प्रिया एवं आकाश के शुभ विवाह समारोह में सादर आमंत्रित करते हैं। गुरुवार, 11 फ़रवरी 2027 को सेंट्रल पार्क बैंक्वेट, फ़रीदाबाद में आपकी उपस्थिति हमारे लिए सबसे सुंदर उपहार होगी।'
              : 'Together with our families, we invite you to celebrate the wedding of Priya & Akash on Thursday, 11 February 2027 at Central Park Banquet, Faridabad. Your presence and blessings mean everything to us.'}
          </p>

          <HeritageRule className="my-8 justify-start sm:my-10" />

          {/* Quiet Ledger Countdown */}
          <div className="grid max-w-md grid-cols-3">
            {[
              { val: countdown.days, label: lang === 'hi' ? 'दिन' : 'Days' },
              { val: countdown.hours, label: lang === 'hi' ? 'घंटे' : 'Hours' },
              { val: countdown.mins, label: lang === 'hi' ? 'मिनट' : 'Minutes' },
            ].map((item, i) => (
              <div
                key={item.label}
                className={i > 0 ? 'border-l border-brass/30 pl-5 sm:pl-6' : ''}
              >
                <p className="font-serif text-[2.4rem] font-light leading-none text-umber sm:text-5xl">
                  {String(item.val).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={onOpenPatrika}
              className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-terracotta"
            >
              {lang === 'hi' ? 'निमंत्रण पत्रिका देखें' : 'View Digital Patrika Card'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Jharokha-bracketed Editorial Still Life */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, delay: 0.1, ease: EASE }}
          className="px-2 lg:col-span-6 lg:px-0"
        >
          <JharokhaFrame>
            <div className="editorial-photo-wrap aspect-[4/5] w-full">
              <img
                src="./images/editorial-mandap.jpg"
                alt="Brass urli with floating jasmine and marigold petals in a sunlit sandstone alcove"
                className="h-full w-full object-cover"
              />
            </div>
          </JharokhaFrame>
        </motion.div>
      </div>
    </section>
  );
}
