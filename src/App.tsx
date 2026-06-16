import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Reasons from './components/Reasons';
import Playlist from './components/Playlist';
import Letter from './components/Letter';
import Birthday from './components/Birthday';
import SecretMessage from './components/SecretMessage';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="w-full relative overflow-x-hidden font-sans">
      {/* Premium UI Structure: Global Layout Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none mix-blend-screen">
        {/* Cinematic noise overlay for texture */}
        <div className="absolute inset-0 w-full h-full opacity-[0.02]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
      </div>
      
      <Hero />
      <Timeline />
      <Gallery />
      <Reasons />
      <Playlist />
      <Letter />
      <Birthday />
      <SecretMessage />
      <AudioPlayer />
    </main>
  );
}
