import { ArrowUpRight, CalendarPlus, FileText } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl, downloadWeddingIcs } from '../utils/calendar';
import { useLang } from '../context/LangContext';
import { PatrikaCrest } from './HeritageMotifs';

export default function EditorialVenueFooter({ onOpenPatrika }) {
  const { lang } = useLang();
  const ev = WEDDING_DATA.events[0];

  return (
    <section
      id="venue"
      className="flex min-h-[100svh] flex-col justify-between bg-alabaster pt-20 text-umber sm:pt-24"
    >
      <div className="mx-auto my-auto w-full max-w-[1320px] px-5 pb-16 sm:px-12 sm:pb-20">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-terracotta">
          {lang === 'hi' ? '०४ · विवाह स्थल' : '04 · The Venue'}
        </p>

        <h2 className="mt-4 font-serif text-[clamp(2.55rem,10vw,6.2rem)] font-light leading-[0.98] tracking-[-0.01em] text-umber sm:mt-5">
          Central Park Banquet
        </h2>
        <p className="mt-3 font-serif text-xl italic text-muted sm:text-3xl">
          Faridabad, Delhi-NCR
        </p>

        <div className="mt-10 grid gap-7 border-t border-brass/45 pt-9 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-10">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
              {lang === 'hi' ? 'दिनांक' : 'Date'}
            </p>
            <p className="mt-2 font-serif text-2xl text-umber">
              {lang === 'hi' ? 'गुरुवार, 11 फ़रवरी 2027' : 'Thursday, 11 February 2027'}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
              {lang === 'hi' ? 'समय' : 'Time'}
            </p>
            <p className="mt-2 font-serif text-2xl text-umber">
              {lang === 'hi' ? 'बारात: रात 8:00 बजे' : 'Baraat: 8:00 PM'}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
              {lang === 'hi' ? 'मौसम' : 'Evening Weather'}
            </p>
            <p className="mt-2 font-serif text-2xl text-umber">
              {lang === 'hi' ? 'सुहावनी ठंड · शॉल साथ लाएँ' : 'Cool February · carry a shawl'}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-14 sm:gap-12">
          <a
            href={ev.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-terracotta"
          >
            {lang === 'hi' ? 'गूगल मैप पर रास्ता देखें' : 'Get Directions'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-umber"
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'hi' ? 'गूगल कैलेंडर में जोड़ें' : 'Add to Google Calendar'}
          </a>

          <button
            type="button"
            onClick={() => downloadWeddingIcs()}
            className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-muted"
          >
            {lang === 'hi' ? 'कैलेंडर फ़ाइल (.ics)' : 'Download .ics'}
          </button>

          <button
            type="button"
            onClick={onOpenPatrika}
            className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-umber"
          >
            <FileText className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
            {lang === 'hi' ? 'डिजिटल पत्रिका कार्ड' : 'Keepsake Patrika Card'}
          </button>
        </div>

        {/* Scannable Venue QR Code (matches Pratyush's wedding UX) */}
        {ev.qrUrl && (
          <div className="mt-12 flex items-center gap-5 border-t border-brass/30 pt-8">
            <a
              href={ev.mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Scan or tap to open Central Park Banquet in Google Maps"
              className="shrink-0 border border-brass/45 bg-white p-2 transition-transform hover:scale-[1.03]"
            >
              <img
                src={ev.qrUrl}
                alt="QR code for Central Park Banquet, Faridabad"
                className="h-24 w-24 object-contain"
              />
            </a>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                {lang === 'hi' ? 'क्यूआर कोड स्कैन करें' : 'Scan for Directions'}
              </p>
              <p className="mt-1 text-sm font-light text-umber/85">
                Central Park Banquet, Faridabad
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Open your phone camera or tap the QR.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Whisper-quiet Editorial Footer — padded at bottom for mobile sticky dock */}
      <footer className="border-t border-brass/35 bg-sandstone/70 pb-24 pt-10 sm:pb-10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-12 sm:text-left">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4">
            <PatrikaCrest className="h-6 w-14 text-brass" />
            <p className="font-serif text-2xl font-light text-umber">
              {WEDDING_DATA.couple.bride} <span className="italic text-terracotta">&amp;</span> {WEDDING_DATA.couple.groom}
            </p>
          </div>
          <p className="font-hindi text-xs tracking-[0.1em] text-muted">
            ॥ शुभ विवाह ॥ · 11 फ़रवरी 2027 · {WEDDING_DATA.couple.hashtag}
          </p>
        </div>
      </footer>
    </section>
  );
}
