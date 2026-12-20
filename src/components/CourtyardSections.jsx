import { motion } from 'framer-motion';
import { MapPin, CalendarPlus, Copy, Share2, FileText, DoorOpen } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import { copyText, toast } from '../utils/toast';
import { useLang } from '../context/LangContext';
import { HeritageRule } from './HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];

export function BlessingsAndFamilies() {
  const { lang } = useLang();

  return (
    <section id="blessings" className="px-5 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.75, ease: EASE }}
        className="patrika-border mx-auto max-w-[440px] rounded-t-[7rem] rounded-b-2xl bg-[#FCF7EC]/95 px-6 pb-10 pt-10"
      >
        <img
          src="./images/ganesha-lotus.jpg"
          alt="Lord Ganesha on a lotus blossom"
          className="mx-auto h-28 w-28 object-contain mix-blend-multiply"
        />

        <p className="mt-3 font-hindi text-[13.5px] leading-relaxed text-brass-muted">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
        </p>

        <HeritageRule className="mx-auto my-6 max-w-[180px]" />

        <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-sage-mid">
          {lang === 'hi' ? 'दोनों परिवारों के संग' : 'With The Blessings Of Both Families'}
        </p>

        <div className="mt-5 grid gap-5">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
              {lang === 'hi' ? 'वधू पक्ष · जयपुर' : 'Bride’s Family · Jaipur'}
            </p>
            <p className="mt-0.5 font-script text-4xl text-sage">Priya</p>
            <p className="font-hindi text-xs text-muted">पधारो म्हारे देश</p>
          </div>

          <span className="mx-auto h-px w-12 bg-brass/45" />

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
              {lang === 'hi' ? 'वर पक्ष · दिल्ली-एनसीआर' : 'Groom’s Family · Delhi-NCR'}
            </p>
            <p className="mt-0.5 font-script text-4xl text-sage">Akash</p>
            <p className="font-hindi text-xs text-muted">ढोल, स्नेह एवं खुशियाँ</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function EveningCelebrations() {
  const { lang } = useLang();

  const moments = [
    {
      num: 'I',
      time: '8:00 PM',
      title: 'Baraat & Welcome',
      hi: 'बारात एवं स्वागत',
      detail: 'Joyful arrival of the groom and family with dhol beats and warmth at Central Park Banquet.',
    },
    {
      num: 'II',
      time: 'Following Baraat',
      title: 'Varmala & Dinner',
      hi: 'वरमाला एवं प्रीतिभोज',
      detail: 'Exchange of fresh floral garlands followed by dinner under the courtyard lights.',
    },
    {
      num: 'III',
      time: 'As per Muhurat',
      title: 'Saat Pheras',
      hi: 'पावन सात फेरे',
      detail: 'Sacred Vedic vows around the holy Agni with blessings from elders and loved ones.',
    },
  ];

  return (
    <section id="schedule" className="px-5 py-12 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sage-mid">
        {lang === 'hi' ? 'गुरुवार, 11 फ़रवरी 2027' : 'Thursday, 11 February 2027'}
      </p>
      <h2 className="mt-1.5 font-serif text-3xl font-medium text-sage sm:text-4xl">
        {lang === 'hi' ? <span className="font-hindi">संध्या कार्यक्रम</span> : 'The Wedding Day'}
      </h2>

      {/* Hand-painted Mandap & Lotus Pond Watercolor Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto mt-6 max-w-[460px] overflow-hidden rounded-2xl border border-brass/45 bg-parchment shadow-sm"
      >
        <img
          src="./images/mandap-finale.jpg"
          alt="Hand-painted watercolor wedding mandap beside a lotus pond"
          className="aspect-[16/9] w-full object-cover"
        />
      </motion.div>

      <div className="mx-auto mt-6 grid max-w-[440px] gap-4">
        {moments.map((m, i) => (
          <motion.div
            key={m.num}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
            className="patrika-border rounded-2xl bg-[#FCF7EC]/95 px-6 py-6 text-center"
          >
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-brass-muted">
              {m.num} · {m.time}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-sage">
              {lang === 'hi' ? <span className="font-hindi">{m.hi}</span> : m.title}
            </h3>
            <p className="mt-2 font-serif text-[16px] italic leading-relaxed text-ink/80">
              {m.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function VenueAndFooter({ onOpenPatrika, onReplayDoors }) {
  const { lang } = useLang();
  const ev = WEDDING_DATA.events[0];

  const handleCopy = async () => {
    if (await copyText('Central Park Banquet, Faridabad — https://maps.app.goo.gl/LCwfeU92Y4mVq5Mi7')) {
      toast('Venue link copied!');
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Priya & Akash — Shubh Vivah',
          text: 'Join Priya & Akash on Thursday, 11 February 2027 at Central Park Banquet, Faridabad. #PriyaWedsAkash',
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
    <section id="venue" className="px-5 pb-28 pt-10 text-center">
      <div className="patrika-border mx-auto max-w-[440px] rounded-2xl bg-[#FCF7EC]/95 px-6 py-8">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-sage-mid">
          {lang === 'hi' ? 'विवाह स्थल' : 'The Celebration Venue'}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-sage sm:text-4xl">
          Central Park Banquet
        </h2>
        <p className="mt-1 font-serif text-lg italic text-muted">
          Faridabad, Delhi-NCR
        </p>
        <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brass-muted">
          Baraat: 8:00 PM · 11 February 2027
        </p>

        {/* Real Scannable QR Code */}
        <div className="mt-6 flex flex-col items-center">
          <a
            href={ev.mapsUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Scan QR code for Central Park Banquet"
            className="rounded-xl border border-brass/55 bg-white p-2.5 shadow-sm transition-transform hover:scale-[1.03]"
          >
            <img
              src={ev.qrUrl}
              alt="Scannable QR code for Central Park Banquet, Faridabad"
              className="h-32 w-32 object-contain"
            />
          </a>
          <p className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-muted">
            Tap or Scan for Google Maps
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <a
            href={ev.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-courtyard inline-flex min-h-[44px] items-center gap-2 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em]"
          >
            <MapPin className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
            Directions
          </a>
          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className="btn-courtyard-outline inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Calendar
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="btn-courtyard-outline inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy
          </button>
        </div>
      </div>

      {/* Footer Signature */}
      <footer className="mx-auto mt-12 max-w-[420px]">
        <HeritageRule className="mx-auto mb-6 max-w-[200px]" />
        <p className="font-serif text-sm italic text-muted">With love and blessings,</p>
        <p className="mt-1 font-script text-5xl text-sage">
          Priya &amp; Akash
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-brass-muted">
          #PriyaWedsAkash · 11 February 2027
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPatrika}
            className="btn-courtyard-outline inline-flex min-h-[40px] items-center gap-1.5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Patrika Card
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="btn-courtyard-outline inline-flex min-h-[40px] items-center gap-1.5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Share
          </button>
          <button
            type="button"
            onClick={onReplayDoors}
            className="btn-courtyard-outline inline-flex min-h-[40px] items-center gap-1.5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            <DoorOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Replay Doors
          </button>
          <button
            type="button"
            onClick={() => downloadWeddingIcs()}
            className="btn-courtyard-outline inline-flex min-h-[40px] items-center gap-1.5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            .ics
          </button>
        </div>
      </footer>
    </section>
  );
}
