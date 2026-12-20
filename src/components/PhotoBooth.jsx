import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';

const STRIPS = [
  [
    { tag: '01 · JAIPUR', line: 'Pink City grace & warmth' },
    { tag: '02 · DELHI-NCR', line: 'Big-hearted joy & dhol' },
    { tag: '03 · 11 FEB 2027', line: 'Central Park Banquet' },
    { tag: '04 · FOREVER', line: 'Priya & Akash' },
  ],
  [
    { tag: '01 · BARAAT', line: '8:00 PM · Dance & cheers' },
    { tag: '02 · VARMALA', line: 'Under warm fairy lights' },
    { tag: '03 · FEAST', line: 'Winter evening dinner' },
    { tag: '04 · PHERAS', line: 'Seven sacred vows' },
  ],
];

export default function PhotoBooth() {
  const [stripIdx, setStripIdx] = useState(0);
  const [printing, setPrinting] = useState(false);
  const [printed, setPrinted] = useState(false);

  const printStrip = (e) => {
    if (printing) return;
    setPrinting(true);
    if (printed) setStripIdx((i) => (i + 1) % STRIPS.length);
    setPrinted(false);
    setTimeout(() => {
      setPrinted(true);
      setPrinting(false);
      const r = e?.currentTarget?.getBoundingClientRect?.();
      window.dispatchEvent(
        new CustomEvent('wedding-petal-burst', {
          detail: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined,
        })
      );
    }, 320);
  };

  const frames = STRIPS[stripIdx];

  return (
    <div className="mx-auto max-w-[330px] text-center">
      <p className="font-jost text-[10px] font-medium uppercase tracking-[0.28em] text-[#9C7228]">
        Our Little Photo Booth
      </p>
      <h2 className="font-satisfy mt-1 text-4xl text-[#5E1220]">
        Take a Keepsake
      </h2>
      <p className="mt-1 font-serif text-base italic text-[#6E4A4E]">
        Tap below to print a 4-frame strip
      </p>

      {/* Ornate Ivory & Antique Brass Booth Dispenser */}
      <div className="card-stationery relative z-10 mt-6 rounded-t-3xl px-5 pb-4 pt-5">
        <div className="flex items-center justify-between">
          <span className="font-italiana text-sm tracking-[0.18em] text-[#5E1220]">
            P · A STUDIO
          </span>
          <span className="flex items-center gap-1.5 font-jost text-[9px] font-medium uppercase tracking-[0.18em] text-[#6E4A4E]">
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                printing || printed ? 'bg-emerald-600' : 'bg-rose-400'
              }`}
            />
            {printing ? 'Printing' : printed ? 'Ready' : 'Standby'}
          </span>
        </div>

        <button
          type="button"
          onClick={printStrip}
          className="btn-maroon mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2 font-jost text-[10px] font-medium uppercase tracking-[0.22em]"
        >
          <Camera className="h-4 w-4 text-[#DFC180]" aria-hidden="true" />
          {printed ? 'Print Another Strip' : 'Tap To Print'}
        </button>

        <div className="mx-auto mt-4 h-2.5 w-48 rounded-full border border-[#B88D3E]/60 bg-[#2E1318] shadow-inner" />
      </div>

      {/* Sliding Keepsake Strip */}
      <div className="relative -mt-1 flex justify-center overflow-hidden px-6 pb-2">
        <AnimatePresence mode="wait">
          {printed && (
            <motion.div
              key={`${stripIdx}-${printed}`}
              initial={{ y: -260, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -260, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-48 rounded-b-md border-x border-b border-[#DFC180] bg-white p-2.5 text-[#5E1220] shadow-xl"
            >
              <div className="space-y-2">
                {frames.map((f, idx) => (
                  <div
                    key={f.tag}
                    className={`flex flex-col items-center justify-center rounded-sm px-2 py-4 ${
                      idx % 2 === 0 ? 'bg-[#F8EAEB] text-[#5E1220]' : 'bg-[#FBF3E5] text-[#6E4A28]'
                    }`}
                  >
                    <span className="font-jost text-[7.5px] font-semibold uppercase tracking-[0.22em] opacity-75">
                      {f.tag}
                    </span>
                    <span className="mt-0.5 font-serif text-sm italic">
                      {f.line}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 font-satisfy text-2xl leading-none text-[#5E1220]">
                Priya &amp; Akash
              </p>
              <p className="mt-0.5 font-jost text-[7.5px] uppercase tracking-[0.2em] text-[#9C7228]">
                11 · 02 · 2027 · Faridabad
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
