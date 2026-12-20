import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** Listens for `wedding-toast` events (see utils/toast.js) and shows one at a time. */
export default function Toaster() {
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      setMsg({ text: e.detail, id: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setMsg(null), 3200);
    };
    window.addEventListener('wedding-toast', onToast);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('wedding-toast', onToast);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-4 z-[70] flex justify-center px-4"
    >
      <AnimatePresence>
        {msg && (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="flex max-w-sm items-center gap-2 rounded-full border border-[#FFE299]/85 bg-[#4B1018]/95 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#FFF5DE] shadow-[0_12px_28px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-[#FFE299]" />
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
