import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Download } from 'lucide-react';
import { toast } from '../utils/toast';

const EASE = [0.22, 1, 0.36, 1];

let shutterCtx;
function playShutterClick() {
  try {
    shutterCtx = shutterCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = shutterCtx.currentTime;
    const bufferSize = shutterCtx.sampleRate * 0.08;
    const buffer = shutterCtx.createBuffer(1, bufferSize, shutterCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }
    const noise = shutterCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = shutterCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    const gain = shutterCtx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(shutterCtx.destination);
    noise.start(now);
  } catch {
    /* ignore audio restriction */
  }
}

const STRIPS = [
  {
    id: 'royal',
    label: 'Royal Evening',
    preview: './images/moment-varmala.jpg',
    frames: [
      { img: './images/moment-jaipur.jpg', tag: '01 · TWO CULTURES', alt: 'Sunlit Jaipur sandstone archway with marigold garlands' },
      { img: './images/moment-varmala.jpg', tag: '02 · UNDER LIGHTS', alt: 'Couple walking beneath warm golden fairy lights' },
      { img: './images/moment-rings.jpg', tag: '03 · THE PROMISE', alt: 'Mehndi-adorned bridal hands with gold bangles and diya' },
      { img: './images/moment-mandap.jpg', tag: '04 · FOREVER', alt: 'Evening wedding mandap glowing with sacred fire' },
    ],
  },
  {
    id: 'vows',
    label: 'Sacred Vows',
    preview: './images/moment-mandap.jpg',
    frames: [
      { img: './images/moment-rings.jpg', tag: '01 · BLESSINGS', alt: 'Mehndi hands resting beside antique gold bangles' },
      { img: './images/moment-mandap.jpg', tag: '02 · 11 FEB 2027', alt: 'Candlelit wedding mandap beneath twilight sky' },
      { img: './images/moment-jaipur.jpg', tag: '03 · HERITAGE', alt: 'Marigold-draped Jaipur haveli courtyard' },
      { img: './images/moment-varmala.jpg', tag: '04 · #PRIYAWEDSAKASH', alt: 'Couple holding hands under fairy-light canopy' },
    ],
  },
];

function loadImg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCover(ctx, img, x, y, w, h) {
  const ir = img.width / img.height;
  const br = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (ir > br) {
    sw = img.height * br;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / br;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

async function downloadStripPng(strip) {
  const canvas = document.createElement('canvas');
  const W = 540;
  const H = 1320;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Cream deckle paper background
  ctx.fillStyle = '#FFFBF0';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#C59B38';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  // Header
  ctx.fillStyle = '#9B2D16';
  ctx.font = '700 17px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('॥ श्री गणेशाय नमः ॥', W / 2, 58);

  const loaded = await Promise.all(strip.frames.map((fr) => loadImg(fr.img)));
  let y = 84;
  const fw = W - 84;
  const fh = 250;

  strip.frames.forEach((fr, idx) => {
    const img = loaded[idx];
    if (img) {
      drawCover(ctx, img, 42, y, fw, fh);
    } else {
      ctx.fillStyle = '#4B1018';
      ctx.fillRect(42, y, fw, fh);
    }
    ctx.strokeStyle = '#C59B38';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, y, fw, fh);
    ctx.fillStyle = '#4B1018';
    ctx.font = '700 11px "DM Sans", sans-serif';
    ctx.fillText(fr.tag, W / 2, y + fh + 17);
    y += fh + 32;
  });

  ctx.fillStyle = '#4B1018';
  ctx.font = '400 54px "Yatra One", Georgia, serif';
  ctx.fillText('Priya & Akash', W / 2, H - 64);
  ctx.fillStyle = '#9B2D16';
  ctx.font = '700 14px "DM Sans", sans-serif';
  ctx.fillText('11 · 02 · 2027 · FARIDABAD · #PRIYAWEDSAKASH', W / 2, H - 34);

  const link = document.createElement('a');
  link.download = `Priya-Akash-${strip.id}-strip.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  toast('Keepsake photo strip saved!');
}

/**
 * Ornate Printable Photo Booth Dispenser (inspired by Fairytale & Radha Krishna).
 * Features real editorial sample photographs, camera flash, shutter sound & high-res PNG export!
 */
export default function PatrikaPhotoBooth({ lang = 'en' }) {
  const [stripIdx, setStripIdx] = useState(0);
  const [status, setStatus] = useState('standby');
  const [printed, setPrinted] = useState(false);

  const currentStrip = STRIPS[stripIdx];

  const triggerPrint = (e) => {
    if (status === 'flash' || status === 'printing') return;
    if (printed) {
      setStripIdx((i) => (i + 1) % STRIPS.length);
    }
    setPrinted(false);
    setStatus('flash');
    playShutterClick();
    try { navigator.vibrate?.(22); } catch { /* ignore */ }
    const rect = e?.currentTarget?.getBoundingClientRect?.();

    setTimeout(() => {
      setStatus('printing');
      setPrinted(true);
      window.dispatchEvent(
        new CustomEvent('wedding-petal-burst', {
          detail: rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined,
        })
      );
    }, 260);

    setTimeout(() => {
      setStatus('ready');
    }, 1050);
  };

  return (
    <section id="booth" className="bg-cream-band relative overflow-hidden px-5 py-16 text-center text-[#4B1018]">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9B2D16]">
        {lang === 'hi' ? 'यादगार फोटो बूथ' : 'The Keepsake Studio'}
      </p>
      <h2 className="font-yatra mt-2 text-3xl text-[#4B1018]">
        {lang === 'hi' ? <span className="font-hindi">शादी की झलकियाँ प्रिंट करें</span> : 'Print a Keepsake Strip'}
      </h2>
      <p className="mx-auto mt-1 max-w-xs font-serif text-base italic text-[#7B4A38]">
        Tap the shutter below &amp; watch a 4-frame film strip slide right out.
      </p>

      {/* Ornate Carved Wine & Brass Booth Machine */}
      <div className="relative mx-auto mt-7 max-w-[340px]">
        <div className="arch-patrika relative z-20 rounded-t-[2.2rem] rounded-b-lg px-5 pb-4 pt-5 text-[#FFF5DE]">
          <div className="flex items-center justify-between border-b border-[#FFE299]/35 pb-2.5">
            <span className="font-yatra text-sm tracking-[0.12em] text-[#FFE299]">
              P · A Studio
            </span>
            <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FFF5DE]/90">
              <span
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  status === 'flash'
                    ? 'scale-125 bg-[#FFF7D6] shadow-[0_0_12px_#FFE299]'
                    : status === 'printing' || status === 'ready'
                    ? 'bg-[#FFE299] shadow-[0_0_8px_#FFE299]'
                    : 'bg-[#C84B2A]'
                }`}
              />
              {status === 'flash'
                ? 'Flash'
                : status === 'printing'
                ? 'Printing'
                : status === 'ready'
                ? 'Ready'
                : 'Standby'}
            </span>
          </div>

          {/* Arched Mirror Preview showing live sample photo */}
          <div className="relative mx-auto mt-4 h-28 w-44 overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#FFE299] bg-[#2B070B] shadow-inner">
            <img
              src={currentStrip.preview}
              alt={`${currentStrip.label} preview`}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B070B]/90 via-[#2B070B]/40 to-transparent px-2 pb-1.5 pt-5">
              <p className="font-yatra text-xs leading-none text-[#FFE299]">
                {currentStrip.label}
              </p>
            </div>

            <AnimatePresence>
              {status === 'flash' && (
                <motion.div
                  initial={{ opacity: 0.95 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute inset-0 bg-[#FFFBF0]"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Shutter CTA */}
          <button
            type="button"
            onClick={triggerPrint}
            className="btn-patrika-gold foil-sweep relative mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2 text-[10.5px] uppercase tracking-[0.2em]"
          >
            <Camera className="h-4 w-4" />
            {printed ? 'Print Next Edition' : 'Tap to Print Strip'}
          </button>

          {/* Recessed Brass Dispenser Slot */}
          <div className="mx-auto mt-4 h-3 w-52 rounded-full border border-[#FFE299]/70 bg-[#1B0407] shadow-[inset_0_3px_8px_rgba(0,0,0,0.85)]" />
        </div>

        {/* Ejecting 4-Frame Photographic Keepsake Strip */}
        <div className="relative z-10 -mt-1.5 flex justify-center overflow-hidden px-4 pb-4">
          <AnimatePresence mode="wait">
            {printed && (
              <motion.div
                key={`${currentStrip.id}-open`}
                initial={{ y: -380, opacity: 0.5 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -380, opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="relative w-60 rounded-b-sm border-x border-[#C59B38] bg-[#FFFBF0] p-2.5 pb-5 text-[#4B1018] shadow-[0_24px_48px_-14px_rgba(75,16,24,0.45)]"
              >
                <div className="space-y-2.5">
                  {currentStrip.frames.map((fr) => (
                    <div key={fr.tag} className="overflow-hidden border border-[#C59B38]/75 bg-[#FFFBF0]">
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#4B1018]">
                        <img
                          src={fr.img}
                          alt={fr.alt}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                        />
                      </div>
                      <p className="py-1 text-[7.5px] font-bold uppercase tracking-[0.2em] text-[#9B2D16]">
                        {fr.tag}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="font-yatra mt-3 text-2xl leading-none text-[#4B1018]">
                  Priya &amp; Akash
                </p>
                <p className="mt-1 text-[7.5px] font-bold uppercase tracking-[0.22em] text-[#9B2D16]">
                  11 · 02 · 2027 · #PriyaWedsAkash
                </p>

                <button
                  type="button"
                  onClick={() => downloadStripPng(currentStrip)}
                  className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#C59B38] bg-[#FFF5DE] px-4 py-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#4B1018] transition hover:bg-[#FFE299]"
                >
                  <Download className="h-3 w-3" /> Save PNG
                </button>

                <span className="deckle-bottom absolute inset-x-0 -bottom-[9px] h-[10px]" aria-hidden="true" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
