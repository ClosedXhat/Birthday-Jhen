import { useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import confetti from 'canvas-confetti';

export default function Birthday() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  useEffect(() => {
    if (isInView) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#d4af37', '#f3e5ab', '#ffffff', '#c4a4e3']
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#d4af37', '#f3e5ab', '#ffffff', '#c4a4e3']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isInView]);

  return (
    <section ref={ref} className="py-40 bg-matte-black relative flex items-center justify-center min-h-[80vh] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
           initial={{ opacity: 0 }}
           animate={isInView ? { opacity: 0.3 } : { opacity: 0 }}
           transition={{ duration: 2 }}
           className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gradient-radial from-gold via-transparent to-transparent opacity-20 blur-[80px]"
        />
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <span className="text-xl md:text-2xl text-rose-gold font-serif italic mb-6 block">To the love of my life, my beautiful baby,</span>
          <h2 className="font-serif text-6xl md:text-8xl lg:text-[9rem] text-cream drop-shadow-[0_0_30px_rgba(205,162,145,0.4)]">
            Happy<br/>Birthday
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
