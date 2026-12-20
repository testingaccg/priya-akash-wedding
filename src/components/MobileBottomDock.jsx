import { Calendar, MapPin, FileText, Volume2, VolumeX } from 'lucide-react';

/**
 * Sticky 4-tab bottom bar inspired by Palace Garden — effortless one-thumb UX on mobile.
 */
export default function MobileBottomDock({ musicPlaying, onToggleMusic, onOpenPatrika }) {
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2"
    >
      <div className="mx-auto flex max-w-[420px] items-center justify-between gap-1 rounded-full border border-brass/55 bg-parchment/95 p-1.5 shadow-[0_10px_30px_rgba(43,35,29,0.22)] backdrop-blur-md">
        <a
          href="#schedule"
          className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/80 transition hover:bg-sage-soft hover:text-sage"
        >
          <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <span className="mt-0.5">Schedule</span>
        </a>
        <a
          href="#venue"
          className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/80 transition hover:bg-sage-soft hover:text-sage"
        >
          <MapPin className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <span className="mt-0.5">Venue</span>
        </a>
        <button
          type="button"
          onClick={onOpenPatrika}
          className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full bg-sage text-[9px] font-semibold uppercase tracking-[0.1em] text-parchment shadow-sm transition active:scale-95"
        >
          <FileText className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
          <span className="mt-0.5">Card</span>
        </button>
        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={!!musicPlaying}
          className="flex min-h-[42px] flex-1 flex-col items-center justify-center rounded-full text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/80 transition hover:bg-sage-soft hover:text-sage"
        >
          {musicPlaying ? (
            <Volume2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          )}
          <span className="mt-0.5">{musicPlaying ? 'On' : 'Music'}</span>
        </button>
      </div>
    </nav>
  );
}
