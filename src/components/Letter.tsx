import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Letter() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-32 md:py-56 bg-[#080808] relative overflow-hidden flex items-center justify-center min-h-[90vh]">
      
      <motion.div 
        style={{ y: y1, opacity }}
        className="max-w-3xl mx-auto px-6 md:px-12 relative z-10 w-full text-center"
      >
        <span className="block text-rose-gold text-xs tracking-[0.2em] uppercase font-light mb-16 md:mb-24">A Birthday Note</span>
        
        <div className="space-y-10 md:space-y-12 font-serif text-2xl md:text-4xl lg:text-5xl text-cream/90 leading-snug md:leading-snug font-light tracking-wide">
          <p>
            Another year around the sun, and another year you've made the world around you so much brighter.
          </p>
          <p>
            It's a privilege to know you, to witness your journey, and to see the amazing person you continue to become. You always bring out the best in everyone you meet.
          </p>
          <p className="italic text-cream">
            Today is entirely to celebrate you, my love. Have the happiest of birthdays, Jhen. May this new year bring you everything you've ever wished for and so much more.
          </p>
        </div>

        <div className="mt-24 md:mt-32">
          <p className="text-rose-gold/80 tracking-[0.2em] text-sm uppercase font-light">Happy Birthday!</p>
        </div>
      </motion.div>
    </section>
  );
}
