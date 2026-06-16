import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const reasons = [
  "The incredible passion you show for the things you love.",
  "How you effortlessly always know how to make people perfectly smile.",
  "Your kindness and warmth, even when the world doesn't deserve it.",
  "Your amazing energy and the positive vibe you bring everywhere.",
  "Your contagious laugh that instantly brightens up the room.",
  "Because my world is simply a better place with you in it, baby."
];

export default function Reasons() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReason = () => {
    setCurrentIndex((prev) => (prev + 1) % reasons.length);
  };

  return (
    <section className="py-32 md:py-48 bg-matte-black relative flex flex-col items-center justify-center min-h-[80vh] overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-24 md:mb-32 z-10 w-full px-6 mt-16"
      >
        <span className="text-rose-gold text-xs tracking-[0.2em] uppercase font-light mb-6 block">Countless</span>
        <h2 className="font-serif text-4xl md:text-6xl text-cream tracking-tight">Things I Admire About You</h2>
      </motion.div>

      <div className="relative w-full max-w-4xl cursor-pointer z-10 px-6" onClick={nextReason}>
        <div className="relative min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center"
            >
              
              <div className="max-w-2xl px-4 md:px-0">
                <p className="font-serif text-3xl md:text-5xl text-cream leading-tight md:leading-snug font-light italic text-cream/90">
                  "{reasons[currentIndex]}"
                </p>
              </div>
              
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4">
          {reasons.map((_, i) => (
            <div 
              key={i} 
              className={`transition-all duration-700 ease-out ${
                i === currentIndex ? "w-8 h-px bg-rose-gold" : "w-1 h-px bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
