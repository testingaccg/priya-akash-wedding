import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const FULL_QUOTE =
  'In every lifetime, two hearts find their way home — celebrate with us as Priya & Akash begin forever.';

export default function TypewriterBlessing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [text, setText] = useState('');

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setText(FULL_QUOTE.slice(0, i));
      if (i >= FULL_QUOTE.length) clearInterval(id);
    }, 26);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="mx-auto min-h-[4.5rem] max-w-sm px-2 text-center">
      <p className="font-serif text-xl italic leading-relaxed text-[#5E1220]">
        “{text}
        {text.length < FULL_QUOTE.length && (
          <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-[#B88D3E] align-middle" />
        )}
        ”
      </p>
    </div>
  );
}
