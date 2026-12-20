import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';
import { JharokhaFrame } from './HeritageMotifs';

const EASE = [0.22, 1, 0.36, 1];

export default function EditorialTwoFamilies() {
  const { lang } = useLang();

  return (
    <section
      id="families"
      className="flex min-h-[100svh] items-center bg-sandstone py-16 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 sm:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Macro Brass Diya & Silk Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.95, ease: EASE }}
          className="order-2 px-2 lg:order-1 lg:col-span-5 lg:px-0"
        >
          <JharokhaFrame>
            <div className="editorial-photo-wrap aspect-[4/5] w-full">
              <img
                src="./images/editorial-diya.jpg"
                alt="Lit brass diya resting beside raw silk and marigold petals on sandstone"
                className="h-full w-full object-cover"
              />
            </div>
          </JharokhaFrame>
        </motion.div>

        {/* Restrained Family Typography with subtle Jaipur × Delhi-NCR heritage touches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
          className="order-1 lg:order-2 lg:col-span-7 lg:pl-8"
        >
          <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-terracotta">
            {lang === 'hi' ? '०२ · दो परिवार' : '02 · The Two Families'}
          </p>

          <h2 className="mt-4 font-serif text-[clamp(2.35rem,7vw,3.9rem)] font-light leading-[1.08] text-umber sm:mt-5">
            {lang === 'hi' ? (
              <span className="font-hindi leading-[1.28]">
                जयपुर से दिल्ली-एनसीआर तक।
              </span>
            ) : (
              <>
                From Jaipur to{' '}
                <span className="italic">Delhi-NCR.</span>
              </>
            )}
          </h2>

          <div className="mt-10 grid gap-9 border-t border-brass/45 pt-9 sm:mt-12 sm:grid-cols-2 sm:gap-12 sm:pt-10">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
                {lang === 'hi' ? 'वधू पक्ष · जयपुर' : 'Bride’s Side · Jaipur'}
              </p>
              <h3 className="mt-2.5 font-serif text-4xl font-normal text-umber">
                Priya
              </h3>
              <p className="mt-1.5 font-hindi text-sm text-terracotta">
                प्रिया · पधारो म्हारे देश
              </p>
              <p className="mt-3.5 text-[14.5px] font-light leading-[1.8] text-muted">
                {lang === 'hi'
                  ? 'गुलाबी नगरी जयपुर की परंपरा, राजस्थानी आत्मीयता और शुभ संस्कारों के साथ।'
                  : 'Rajasthani grace, marigold warmth, and the timeless hospitality of the Pink City.'}
              </p>
            </div>

            <div className="border-t border-brass/30 pt-8 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
                {lang === 'hi' ? 'वर पक्ष · दिल्ली-एनसीआर' : 'Groom’s Side · Delhi-NCR'}
              </p>
              <h3 className="mt-2.5 font-serif text-4xl font-normal text-umber">
                Akash
              </h3>
              <p className="mt-1.5 font-hindi text-sm text-terracotta">
                आकाश · ढोल, मिलनी और खुशियाँ
              </p>
              <p className="mt-3.5 text-[14.5px] font-light leading-[1.8] text-muted">
                {lang === 'hi'
                  ? 'दिल्ली-एनसीआर के स्नेह, उमंग और पंजाबी परिवार के खुले दिल वाले आतिथ्य के साथ।'
                  : 'Punjabi warmth, joyful dhol energy, and the open-hearted spirit of Delhi-NCR.'}
              </p>
            </div>
          </div>

          <p className="mt-10 border-t border-brass/30 pt-6 font-serif text-lg italic text-umber/80 sm:mt-12">
            {lang === 'hi'
              ? '“आपका आशीर्वाद इस नए अध्याय की सबसे बड़ी पूँजी है।”'
              : '“Two traditions meeting gently in one unforgettable evening.”'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
