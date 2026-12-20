import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, X } from 'lucide-react';

export const THEMES = [
  { id: 'haveli', name: 'Jaipur Indigo Haveli', desc: 'Block-print indigo & terracotta', swatch: '#16324F' },
  { id: 'sandstone', name: 'Sunlit Sandstone', desc: 'Sabyasachi full-bleed editorial', swatch: '#9C2D22' },
  { id: 'pinkcity', name: 'Pink City Postcard', desc: '50/50 split Jaipur & sage', swatch: '#C74559' },
  { id: 'soiree', name: 'Champagne & Noir', desc: 'Dark fashion-house soirée', swatch: '#C8A96A' },
  { id: 'letterpress', name: 'Cotton Letterpress', desc: 'Minimal handmade paper folio', swatch: '#B86F14' },
  { id: 'cinema', name: 'Cinema Reel', desc: 'Film poster & wine burgundy', swatch: '#4B1621' },
];

export default function ThemeSwitcher({ active, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 left-4 z-50 sm:bottom-5 sm:left-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-2.5 w-64 rounded-xl border border-black/10 bg-[#FAF8F5]/95 p-2 shadow-2xl backdrop-blur-md text-[#1E1916]"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6E6258]">
                Preview Designs
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close theme switcher"
                className="p-1 text-[#6E6258] hover:text-[#1E1916]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1 space-y-1">
              {THEMES.map((t) => {
                const isActive = t.id === active;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onChange(t.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition ${
                      isActive ? 'bg-[#1E1916] text-[#FAF6F0]' : 'hover:bg-black/5'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-white/40 shadow-sm"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold leading-tight">{t.name}</span>
                      <span className={`block text-[10px] leading-tight ${isActive ? 'text-white/70' : 'text-[#6E6258]'}`}>
                        {t.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-[#1E1916]/90 px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] shadow-lg backdrop-blur-md transition hover:scale-[1.03]"
      >
        <Palette className="h-3.5 w-3.5 text-[#E5CFA2]" aria-hidden="true" />
        Themes
      </button>
    </div>
  );
}
