import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Flame, Music2 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';
import { useLang } from '../context/LangContext';

const EASE = [0.22, 1, 0.36, 1];

const RITUALS = [
  {
    id: 'baraat',
    tabEn: 'Baraat & Dhol',
    tabHi: 'बारात और ढोल',
    badgeEn: 'Delhi-NCR Spirit',
    badgeHi: 'दिल्ली-एनसीआर का जश्न',
    titleEn: 'Baraat & Dhol',
    titleHi: 'बारात एवं ढोल स्वागत',
    icon: Music2,
    color: 'from-marigold/15 to-ivory',
    descEn:
      'Akash arrives with dhol beats, joyful dancing, family cheers, and a grand festive welcome outside Central Park Banquet.',
    descHi:
      'ढोल की थाप, संगीत और परिवार के उल्लास के साथ आकाश की बारात का सेंट्रल पार्क बैंक्वेट पर भव्य स्वागत।',
    actionLabel: 'Shower Marigold Petals',
    toastMsg: 'बधाई हो · Baraat celebrations begin!',
  },
  {
    id: 'milni',
    tabEn: 'Milni',
    tabHi: 'मिलनी',
    badgeEn: 'Punjabi Khatri · Arora Tradition',
    badgeHi: 'पंजाबी परंपरा',
    titleEn: 'Warm Milni',
    titleHi: 'शुभ मिलनी रस्म',
    icon: Sparkles,
    color: 'from-sindoor/10 to-ivory',
    descEn:
      'Two families from Jaipur and Delhi-NCR embrace with fragrant marigold garlands, laughter, and lifelong warmth.',
    descHi:
      'जयपुर और दिल्ली-एनसीआर के दोनों परिवारों का गेंदे की मालाओं, हँसी और स्नेह के साथ आत्मीय मिलन।',
    actionLabel: 'Celebrate the Union',
    toastMsg: 'दो परिवारों का सुंदर संगम · Warm Milni!',
  },
  {
    id: 'varmala',
    tabEn: 'Varmala',
    tabHi: 'वरमाला',
    badgeEn: 'Under the Lights',
    badgeHi: 'जयमाला पल',
    titleEn: 'Varmala / Jaimala',
    titleHi: 'वरमाला एवं जयमाला',
    icon: Heart,
    color: 'from-sindoor/12 to-marigold/10',
    descEn:
      'Priya & Akash exchange fresh floral garlands amidst cheers, confetti, and unforgettable family moments.',
    descHi:
      'तालियों, फूलों की वर्षा और खुशियों के बीच प्रिया और आकाश का वरमाला आदान-प्रदान।',
    actionLabel: 'Send Blessings',
    toastMsg: 'शुभ आशीर्वाद · Varmala blessings sent!',
  },
  {
    id: 'pheras',
    tabEn: 'Pheras',
    tabHi: 'सात फेरे',
    badgeEn: 'Sacred Hindu Vows',
    badgeHi: 'पवित्र वचन',
    titleEn: 'Saat Pheras',
    titleHi: 'पवित्र सात फेरे',
    icon: Flame,
    color: 'from-emeraldAccent/10 to-ivory',
    descEn:
      'Around the sacred Agni, Priya & Akash take seven eternal vows of friendship, love, prosperity, and togetherness.',
    descHi:
      'पावन अग्नि को साक्षी मानकर प्रिया और आकाश प्रेम, विश्वास और साथ के सात जन्मों के वचन लेते हैं।',
    actionLabel: 'Offer Floral Shower',
    toastMsg: '॥ शुभ विवाह ॥ Seven vows blessed!',
  },
];

export default function BiyeRitualsInteractive() {
  const { lang } = useLang();
  const [activeId, setActiveId] = useState(RITUALS[0].id);
  const current = RITUALS.find((r) => r.id === activeId) || RITUALS[0];
  const Icon = current.icon;

  const triggerBlessing = (e) => {
    soundEngine.playSoftTick?.();
    toast(current.toastMsg);
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      })
    );
  };

  return (
    <div className="mt-8 border-t border-kansa/25 pt-7">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-kansa-muted">
          {lang === 'hi' ? 'विवाह की रस्में · Wedding Moments' : 'Celebrating Both Families'}
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-sindoor sm:text-3xl">
          {lang === 'hi' ? (
            <span className="font-hindi">जयपुर × दिल्ली की पावन रस्में</span>
          ) : (
            'Moments of the Evening'
          )}
        </h3>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Wedding rituals">
        {RITUALS.map((r) => {
          const active = r.id === activeId;
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.playSoftTick?.();
                setActiveId(r.id);
              }}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? 'border-sindoor bg-sindoor text-ivory shadow-sm'
                  : 'border-kansa/45 bg-ivory text-ink/80 hover:border-sindoor/50 hover:text-sindoor'
              }`}
            >
              {lang === 'hi' ? <span className="font-hindi">{r.tabHi}</span> : r.tabEn}
            </button>
          );
        })}
      </div>

      {/* Active Ritual Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`mt-5 rounded-xl border border-kansa/35 bg-gradient-to-br ${current.color} p-5 text-center sm:p-7`}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-kansa/50 bg-ivory text-sindoor shadow-sm">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-emeraldAccent">
            {lang === 'hi' ? current.badgeHi : current.badgeEn}
          </p>
          <h4 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {lang === 'hi' ? <span className="font-hindi">{current.titleHi}</span> : current.titleEn}
          </h4>
          <p className="mx-auto mt-2 max-w-lg font-serif text-base leading-relaxed text-ink/80 sm:text-lg">
            {lang === 'hi' ? <span className="font-hindi text-[15px]">{current.descHi}</span> : current.descEn}
          </p>
          <button
            type="button"
            onClick={triggerBlessing}
            className="btn-biye-secondary mt-5 inline-flex min-h-[42px] items-center gap-2 px-5 py-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em]"
          >
            <Sparkles className="h-3.5 w-3.5 text-marigold-deep" aria-hidden="true" />
            {current.actionLabel}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
