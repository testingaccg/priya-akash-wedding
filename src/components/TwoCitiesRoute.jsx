import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Heart } from 'lucide-react';
import { useLang } from '../context/LangContext';

const STOPS = [
  {
    id: 'jaipur',
    city: 'Jaipur',
    cityHi: 'जयपुर',
    tag: 'Bride’s Side · Priya',
    tagHi: 'वधू पक्ष · प्रिया',
    accent: 'bg-rani text-ivory',
    ring: 'border-rani/30 bg-rani-soft/70',
    highlight: 'Rajasthani Baniya warmth, Pink City grace, marigold color & timeless hospitality.',
    highlightHi: 'राजस्थानी परंपरा, गुलाबी नगरी का सौंदर्य, गेंदे की रौनक और आत्मीय सत्कार।',
    funFact: 'Brings: Dal Baati Churma & endless warmth',
  },
  {
    id: 'faridabad',
    city: 'Faridabad',
    cityHi: 'फ़रीदाबाद',
    tag: 'The Celebration · 11 Feb 2027',
    tagHi: 'विवाह स्थल · 11 फ़रवरी 2027',
    accent: 'bg-marigold text-plum',
    ring: 'border-marigold/60 bg-marigold-soft',
    highlight: 'Central Park Banquet — where both families meet for one bright, joyful wedding night.',
    highlightHi: 'सेंट्रल पार्क बैंक्वेट — जहाँ दोनों परिवार एक उज्ज्वल, आनंदमय संध्या के लिए मिलेंगे।',
    funFact: 'Meet point: 7:00 PM · Baraat, Varmala & Pheras',
  },
  {
    id: 'delhi',
    city: 'Delhi-NCR',
    cityHi: 'दिल्ली-एनसीआर',
    tag: 'Groom’s Side · Akash',
    tagHi: 'वर पक्ष · आकाश',
    accent: 'bg-mint text-ivory',
    ring: 'border-mint/30 bg-mint-soft',
    highlight: 'Punjabi Khatri & Arora spirit — big-hearted energy, dhol beats & full-throttle joy.',
    highlightHi: 'पंजाबी खत्री एवं अरोड़ा जोश — ढोल की थाप, खुला दिल और भरपूर खुशियाँ।',
    funFact: 'Brings: Bhangra energy & unstoppable Baraat',
  },
];

export default function TwoCitiesRoute() {
  const { lang } = useLang();
  const [selected, setSelected] = useState('faridabad');
  const active = STOPS.find((s) => s.id === selected) || STOPS[1];

  return (
    <section id="journey" className="relative bg-cream/65 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-rani">
            {lang === 'hi' ? 'दो शहर · एक दिल' : 'Two Cities · One Celebration'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-5xl">
            {lang === 'hi' ? (
              <span className="font-hindi">जयपुर से दिल्ली-एनसीआर तक</span>
            ) : (
              <>
                From Pink City to <span className="italic text-rani">Dilli Heart</span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70 sm:text-base">
            {lang === 'hi'
              ? 'दोनों परिवारों की झलक देखने के लिए किसी भी शहर पर टैप करें।'
              : 'Tap any stop along the route to explore what each side brings to the wedding.'}
          </p>
        </div>

        {/* Visual Route Strip */}
        <div className="relative mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 hidden h-0.5 -translate-y-1/2 border-t-2 border-dashed border-rani/30 md:block"
            aria-hidden="true"
          />
          {STOPS.map((stop) => {
            const isActive = stop.id === selected;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => setSelected(stop.id)}
                className={`relative z-10 flex flex-col items-center rounded-3xl border-2 p-6 text-center transition-all duration-200 ${
                  isActive
                    ? `${stop.ring} scale-[1.02] shadow-lg`
                    : 'border-kansa/20 bg-white/80 hover:border-rani/30 hover:bg-white'
                }`}
              >
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${stop.accent}`}>
                  {stop.id === 'faridabad' ? (
                    <Heart className="h-5 w-5" aria-hidden="true" />
                  ) : stop.id === 'jaipur' ? (
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">
                  {lang === 'hi' ? stop.tagHi : stop.tag}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                  {lang === 'hi' ? <span className="font-hindi">{stop.cityHi}</span> : stop.city}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Stop Spotlight */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mx-auto mt-6 max-w-3xl rounded-3xl border border-marigold/40 bg-white p-6 text-center shadow-sm sm:p-8"
        >
          <p className="font-serif text-xl italic leading-relaxed text-ink/85 sm:text-2xl">
            “{lang === 'hi' ? active.highlightHi : active.highlight}”
          </p>
          <p className="mt-3 inline-block rounded-full bg-cream px-4 py-1.5 text-xs font-bold text-rani-deep">
            {active.funFact}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
