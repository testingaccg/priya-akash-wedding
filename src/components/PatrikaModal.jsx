import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Share2 } from 'lucide-react';
import { PatrikaCrest, HeritageRule } from './HeritageMotifs';
import { WEDDING_DATA } from '../data/weddingData';
import { GUEST } from '../utils/guest';
import { toast } from '../utils/toast';
import { renderPassBlob, passFileName } from '../utils/passCanvas';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Heirloom Phone-Sized Keepsake Patrika Card (looks like thick printed cotton stationery).
 * Designed specifically for 9:16 mobile viewing & screenshotting for WhatsApp/Instagram.
 */
export default function PatrikaModal({ open, onClose }) {
  const guestName = GUEST.name || 'Our Honoured Guest';

  const handleSave = async () => {
    try {
      const blob = await renderPassBlob({ name: guestName });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = passFileName(guestName);
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast('Patrika keepsake saved');
    } catch {
      toast('Take a screenshot to save your invite card!');
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom} — Shubh Vivah`,
          text: `You're warmly invited to the wedding of Priya & Akash on 11 February 2027 at Central Park Banquet, Faridabad.`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast('Invite link copied!');
      }
    } catch {
      /* user cancelled share */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation keepsake card"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px] border border-brass/70 bg-alabaster p-3 shadow-2xl"
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invitation card"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-alabaster text-umber hover:bg-sandstone"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Inner double hairline cotton stationery card */}
            <div className="border border-brass/40 px-6 py-10 text-center">
              <p className="font-hindi text-xs tracking-[0.14em] text-terracotta">
                ॥ श्री गणेशाय नमः ॥
              </p>

              <PatrikaCrest className="mx-auto mt-3 h-10 w-24 text-brass" />

              <p className="mt-4 text-[9.5px] font-medium uppercase tracking-[0.28em] text-muted">
                With Warmth &amp; Blessings
              </p>
              <p className="mt-1 font-serif text-lg italic text-umber/85">
                {guestName}
              </p>

              <h3 className="mt-5 font-serif text-[2.9rem] font-light leading-[0.95] text-umber">
                {WEDDING_DATA.couple.bride}
                <br />
                <span className="text-2xl italic text-terracotta">&amp;</span>
                <br />
                {WEDDING_DATA.couple.groom}
              </h3>

              <HeritageRule className="mx-auto my-6 max-w-[180px]" />

              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-umber">
                Thursday, 11 February 2027
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                Baraat at 8:00 PM
              </p>
              <p className="mt-3 font-serif text-lg italic text-terracotta">
                Central Park Banquet, Faridabad
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-muted/80">
                Jaipur · Delhi-NCR
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex min-h-[42px] items-center justify-center gap-1.5 border border-umber bg-umber text-[10px] font-medium uppercase tracking-[0.16em] text-alabaster active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                  Save Card
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex min-h-[42px] items-center justify-center gap-1.5 border border-brass/60 bg-sandstone/60 text-[10px] font-medium uppercase tracking-[0.16em] text-umber active:scale-[0.98]"
                >
                  <Share2 className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  Share
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
