import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const QUOTES = {
  en: '“Two joyful traditions, one luminous evening — may your blessings guide Priya & Akash forever.”',
  hi: '“दो पावन परंपराएँ, एक अविस्मरणीय संध्या — आपका स्नेह व आशीर्वाद प्रिया एवं आकाश के संग सदैव बना रहे।”',
};

/**
 * Soft bilingual typewriter blessing quote (inspired by Punjabi Sikh).
 */
export default function PatrikaTypewriter({ lang = 'en' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [text, setText] = useState('');
  const [runKey, setRunKey] = useState(0);

  const fullQuote = QUOTES[lang] || QUOTES.en;

  useEffect(() => {
    if (!inView) return;
    setText('');
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setText(fullQuote.slice(0, i));
      if (i >= fullQuote.length) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [inView, fullQuote, runKey]);

  const done = text.length >= fullQuote.length;

  return (
    <div ref={ref} className="mx-auto mt-5 min-h-[5.4rem] max-w-sm px-2 text-center">
      <p
        className={`text-xl leading-relaxed text-[#FFF5DE]/95 ${
          lang === 'hi' ? 'font-hindi text-[17px]' : 'font-serif italic'
        }`}
      >
        {text}
        {!done && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-[#FFE299] align-middle"
          />
        )}
      </p>
      {done && (
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          aria-label="Replay blessing quote"
          className="mt-2 inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#FFE299]/65 transition hover:text-[#FFE299]"
        >
          <RotateCcw className="h-2.5 w-2.5" /> Replay
        </button>
      )}
    </div>
  );
}
