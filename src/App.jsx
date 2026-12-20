import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import HaveliDoorsGate from './components/HaveliDoorsGate';
import MaharajaPatrika from './components/MaharajaPatrika';
import AmbientCanvas from './components/AmbientCanvas';
import Toaster from './components/Toaster';
import { LangProvider } from './context/LangContext';
import { IS_HOST } from './utils/guest';
import { soundEngine } from './utils/soundEngine';

const HostLinkMaker = lazy(() => import('./components/HostLinkMaker'));

export default function App() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    soundEngine.onPlaybackChange = (playing) => setMusicPlaying(playing);
    return () => {
      soundEngine.onPlaybackChange = null;
    };
  }, []);

  const handleEnter = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setEntered(true);
    setMusicPlaying(true);
  };

  const toggleMusic = () => {
    setMusicPlaying((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  };

  const replayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setEntered(false);
  };

  return (
    <LangProvider>
      <MotionConfig reducedMotion="never">
        <div className="min-h-screen bg-[#4B1018] text-[#FFF5DE]">
          <AmbientCanvas />
          <Toaster />

          <AnimatePresence>
            {!entered && <HaveliDoorsGate onOpen={handleEnter} />}
          </AnimatePresence>

          <main>
            <MaharajaPatrika
              entered={entered}
              musicPlaying={musicPlaying}
              onToggleMusic={toggleMusic}
              onReplayDoors={replayDoors}
            />
            {IS_HOST && (
              <Suspense fallback={null}>
                <HostLinkMaker />
              </Suspense>
            )}
          </main>
        </div>
      </MotionConfig>
    </LangProvider>
  );
}
