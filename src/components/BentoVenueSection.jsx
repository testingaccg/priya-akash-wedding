import { CalendarPlus, Clock, MapPin, Music, Sparkles, Flame, Heart } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { googleCalendarUrl } from '../utils/calendar';
import { useLang } from '../context/LangContext';

const SCHEDULE = [
  { time: '7:00 PM', title: 'Baraat & Dhol', hi: 'बारात एवं ढोल', icon: Music, pill: 'bg-marigold-soft text-rani-deep' },
  { time: '7:45 PM', title: 'Warm Milni', hi: 'शुभ मिलनी', icon: Sparkles, pill: 'bg-rani-soft text-rani' },
  { time: '8:30 PM', title: 'Varmala & Dinner', hi: 'वरमाला एवं भोजन', icon: Heart, pill: 'bg-mint-soft text-mint' },
  { time: 'As per Muhurat', title: 'Saat Pheras', hi: 'पावन सात फेरे', icon: Flame, pill: 'bg-cream text-kansa-muted' },
];

const PALETTE = [
  { name: 'Rani Pink', hex: '#B82552' },
  { name: 'Marigold', hex: '#F59E0B' },
  { name: 'Mint Emerald', hex: '#1F6F5F' },
  { name: 'Warm Gold', hex: '#FFD166' },
];

export default function BentoVenueSection() {
  const { lang } = useLang();
  const ev = WEDDING_DATA.events[0];

  return (
    <section id="details" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-rani">
              {lang === 'hi' ? 'विवाह दिवस · 11 फ़रवरी 2027' : 'The Wedding Day'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-5xl">
              {lang === 'hi' ? <span className="font-hindi">सारा कार्यक्रम, एक नज़र में</span> : 'Everything You Need'}
            </h2>
          </div>
          <p className="text-sm font-medium text-ink/65">
            Thursday, 11 February 2027 · Faridabad
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Tile 1: Bold Date Statement (5 cols) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-rani p-7 text-ivory shadow-lg lg:col-span-5 sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-marigold-bright/20 blur-2xl" />
            <div>
              <span className="inline-block rounded-full bg-ivory/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-marigold-bright">
                Save The Date
              </span>
              <p className="mt-5 font-display text-6xl font-bold leading-none text-marigold-bright sm:text-7xl">
                11
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                February 2027
              </p>
              <p className="mt-2 text-sm text-ivory/85">
                Thursday · 7:00 PM onwards · शुभ विवाह
              </p>
            </div>
            <div className="mt-8">
              <a
                href={googleCalendarUrl(ev)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ivory px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-rani transition hover:bg-marigold-bright hover:text-plum"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                Add to Calendar
              </a>
            </div>
          </div>

          {/* Tile 2: Venue Card (7 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-marigold/35 bg-white p-7 shadow-sm lg:col-span-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-mint">
                  {lang === 'hi' ? 'विवाह स्थल · Venue' : 'Venue'}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                  {ev.venue}
                </h3>
                <p className="mt-1 text-base font-medium text-ink/70">
                  {ev.address}
                </p>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rani-soft text-rani">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-cream/70 p-4">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-kansa-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Evening Kickoff
                </p>
                <p className="mt-1 text-sm font-bold text-ink">Baraat arrives 7:00 PM</p>
              </div>
              <div className="rounded-2xl bg-mint-soft p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mint">
                  Weather Note
                </p>
                <p className="mt-1 text-sm font-bold text-ink">Crisp Feb night · ~11–14°C</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={ev.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-festive-primary inline-flex min-h-[46px] items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em]"
              >
                <MapPin className="h-4 w-4 text-marigold-bright" aria-hidden="true" />
                Open Google Maps
              </a>
              <a
                href={ev.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-festive-outline inline-flex min-h-[46px] items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em]"
              >
                View Location Pin
              </a>
            </div>
          </div>

          {/* Tile 3: Evening Flow (8 cols) */}
          <div className="rounded-3xl border border-kansa/25 bg-mint-soft/75 p-7 lg:col-span-8 sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-mint">
              {lang === 'hi' ? 'संध्या कार्यक्रम · Evening Flow' : 'Evening Flow'}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SCHEDULE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm"
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.pill}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                        {item.time}
                      </p>
                      <p className="font-display text-lg font-bold text-ink">
                        {lang === 'hi' ? <span className="font-hindi">{item.hi}</span> : item.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tile 4: Mood & Festive Swatches (4 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-marigold/35 bg-marigold-soft/80 p-7 lg:col-span-4 sm:p-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-kansa-muted">
                Festive Mood
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                Bright &amp; Joyful
              </h3>
              <p className="mt-2 text-sm text-ink/75">
                Bring your brightest smile — think vibrant Indian festive hues and dancing shoes.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {PALETTE.map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-xl bg-white/85 px-3 py-2">
                  <span className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                  <span className="text-[11px] font-bold text-ink/80">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
