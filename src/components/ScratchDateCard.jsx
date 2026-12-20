import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Real HTML5 canvas metallic gold-foil scratch card.
 * Rub with thumb on mobile or mouse on desktop to reveal the wedding date.
 */
export default function ScratchDateCard({ onReveal }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#B98A36');
    grad.addColorStop(0.35, '#E8CB83');
    grad.addColorStop(0.65, '#C4933B');
    grad.addColorStop(1, '#F1D996');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle foil dot grain
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (let x = 8; x < w; x += 14) {
      for (let y = 8; y < h; y += 14) {
        ctx.beginPath();
        ctx.arc(x, y, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#3B2808';
    ctx.font = '600 13px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE TO REVEAL', w / 2, h / 2 - 4);
    ctx.font = 'italic 16px "Cormorant Garamond", serif';
    ctx.fillText('Priya & Akash', w / 2, h / 2 + 18);
  }, [revealed]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    const total = data.length / 4;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 40) clear++;
    }
    if (clear / (total / 4) > 0.36) {
      setRevealed(true);
      onReveal?.();
    }
  };

  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="mx-auto w-full max-w-[330px]">
      <div className="relative h-[146px] w-full overflow-hidden rounded-lg border border-[#E5C97F]/60 bg-[#181534] shadow-xl">
        {/* Revealed Content Underneath */}
        <div className="flex h-full flex-col items-center justify-center px-5 text-center text-[#F5EFE4]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E5C97F]">
            Thursday
          </p>
          <p className="font-aboreto mt-1 text-2xl tracking-[0.08em] sm:text-[1.7rem]">
            11 February 2027
          </p>
          <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFE4]/80">
            Baraat at 8:00 PM · Faridabad
          </p>
        </div>

        {/* Interactive Gold Foil Layer */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={330}
            height={146}
            onPointerDown={(e) => {
              drawing.current = true;
              scratch(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawing.current) scratch(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawing.current = false;
              checkProgress();
            }}
            onPointerLeave={() => {
              if (drawing.current) {
                drawing.current = false;
                checkProgress();
              }
            }}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
          />
        )}
      </div>

      {!revealed && (
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            onReveal?.();
          }}
          className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#11100E]/70 underline underline-offset-4 transition hover:text-[#11100E]"
        >
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Tap to reveal instantly
        </button>
      )}
    </div>
  );
}
