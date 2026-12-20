import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { HeritageRule } from './HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];

const ORDER = [
  {
    num: 'I',
    time: '8:00 PM',
    en: 'Baraat & Welcome',
    hi: 'बारात एवं स्वागत',
    noteEn: 'Arrival of the groom and family at Central Park Banquet.',
    noteHi: 'सेंट्रल पार्क बैंक्वेट पर बारात का भव्य स्वागत।',
    detailEn: 'Led by joyful dhol beats and family celebration — a spirited Delhi-NCR welcome as the evening begins.',
    detailHi: 'ढोल की मधुर थाप और दोनों परिवारों के उल्लास के साथ शाम की शुरुआत।',
  },
  {
    num: 'II',
    time: 'Following Baraat',
    en: 'Varmala & Dinner',
    hi: 'वरमाला एवं प्रीतिभोज',
    noteEn: 'Exchange of garlands followed by dinner under the lights.',
    noteHi: 'वरमाला समारोह के उपरांत रात्रिभोज।',
    detailEn: 'Priya & Akash exchange fresh floral garlands before guests gather for a warm winter evening feast.',
    detailHi: 'फूलों की वरमाला के बाद सभी प्रियजनों के साथ स्वादिष्ट रात्रिभोज का आनंद।',
  },
  {
    num: 'III',
    time: 'As per Muhurat',
    en: 'Saat Pheras',
    hi: 'पावन सात फेरे',
    noteEn: 'Sacred vows around the Agni with family and elders.',
    noteHi: 'पावन अग्नि के समक्ष सात जन्मों के वचन।',
    detailEn: 'Guided by Vedic chants around the sacred fire, sealing seven promises of companionship and love.',
    detailHi: 'वैदिक मंत्रोच्चार और अग्नि की साक्षी में प्रेम, विश्वास और साथ के सात वचन।',
  },
];

export default function EditorialEvening() {
  const { lang } = useLang();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="evening"
      className="flex min-h-[100svh] items-center bg-espresso py-16 text-alabaster sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-brass">
              {lang === 'hi' ? '०३ · संध्या कार्यक्रम' : '03 · Order of the Evening'}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,7vw,4rem)] font-light leading-[1.06] text-alabaster">
              {lang === 'hi' ? (
                <span className="font-hindi leading-[1.28]">गुरुवार, 11 फ़रवरी 2027</span>
              ) : (
                <>
                  Thursday,
                  <br />
                  <span className="italic text-[#E5CFA2]">11 February 2027</span>
                </>
              )}
            </h2>
            <p className="mt-4 text-xs font-light tracking-wide text-alabaster/55">
              {lang === 'hi' ? 'विवरण देखने के लिए किसी भी रस्म पर टैप करें।' : 'Tap any moment to read its significance.'}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-photo-wrap aspect-[16/9] w-full">
              <img
                src="./images/editorial-dinner.jpg"
                alt="Candlelit outdoor wedding dinner table at twilight under sandstone arches"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <HeritageRule tone="light" className="my-10 sm:my-12" />

        {/* Interactive Hairline Ledger Timeline */}
        <ol className="divide-y divide-alabaster/15 border-y border-alabaster/15">
          {ORDER.map((step, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 gap-y-1.5 py-5 text-left transition-colors hover:bg-alabaster/[0.03] sm:grid-cols-12 sm:gap-x-6 sm:py-6"
                >
                  <span className="font-serif text-lg italic text-brass sm:col-span-1">
                    {step.num}
                  </span>
                  <div className="sm:col-span-7 sm:grid sm:grid-cols-7 sm:items-baseline sm:gap-6">
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.2em] text-alabaster/60 sm:col-span-3">
                      {step.time}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-normal text-alabaster sm:col-span-4 sm:mt-0 sm:text-3xl">
                      {lang === 'hi' ? <span className="font-hindi">{step.hi}</span> : step.en}
                    </h3>
                  </div>
                  <p className="hidden text-sm font-light leading-relaxed text-alabaster/60 sm:col-span-3 sm:block">
                    {lang === 'hi' ? step.noteHi : step.noteEn}
                  </p>
                  <span className="flex items-center justify-end text-brass/80 sm:col-span-1">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-11 pr-6 text-[14px] font-light leading-relaxed text-[#E5CFA2]/90 sm:pb-6 sm:pl-[calc(8.333%+1.5rem)] sm:max-w-2xl">
                        {lang === 'hi' ? step.detailHi : step.detailEn}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
