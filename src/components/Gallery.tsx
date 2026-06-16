import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  "public/1.jpg",
  "public/11.jpg",
  "public/12.jpg",
  "public/13.jpg",
  "public/15.jpg",
  "public/16.jpg",
  "public/17.jpg",
  "public/18.jpg",
  "public/2.jpg",
  "public/24.jpg",
  "public/8.jpg",
  "public/9.jpg",
  "public/10.jpg",
];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleDragEnd = (_e: any, { offset }: any) => {
    const swipe = offset.x;
    if (swipe < -50) {
      setIndex((prev) => (prev + 1) % images.length);
    } else if (swipe > 50) {
      setIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <section className="py-24 md:py-48 bg-matte-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="mb-16 md:mb-32 text-center"
        >
          <span className="text-rose-gold text-xs tracking-[0.2em] uppercase font-light mb-6 block">Captured</span>
          <h2 className="font-serif text-5xl md:text-7xl text-cream tracking-tight">Glimpses of You</h2>
        </motion.div>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 grid-flow-dense auto-rows-[200px] lg:auto-rows-[250px]">
          {images.map((src, i) => {
            const isLarge = i === 0;
            const isTall = i === 1;
            const isWide = i === 4;
            
            let spanClass = "col-span-1 row-span-1";
            if (isLarge) spanClass = "col-span-2 row-span-2";
            else if (isTall) spanClass = "col-span-1 row-span-2";
            else if (isWide) spanClass = "col-span-2 row-span-1";

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, delay: (i % 5) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative group overflow-hidden rounded-xl md:rounded-2xl ${spanClass}`}
              >
                <img 
                  src={src} 
                  alt={`Memory ${i + 1}`} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[2s] ease-out"
                  loading="lazy"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Swipeable Card Stack */}
        <div className="relative w-full h-[65vh] max-h-[500px] md:hidden flex justify-center items-center mt-8">
          <AnimatePresence>
            {images.map((src, i) => {
              let diff = i - index;
              if (diff < -Math.floor(images.length / 2)) diff += images.length;
              if (diff > Math.floor(images.length / 2)) diff -= images.length;
              
              if (Math.abs(diff) > 2) return null;

              const isCurrent = diff === 0;
              let x = diff * 35;
              let scale = 1 - Math.abs(diff) * 0.1;
              let opacity = 1 - Math.abs(diff) * 0.35;
              let zIndex = 30 - Math.abs(diff);

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, x: diff * 50 }}
                  animate={{ x, scale, opacity, zIndex }}
                  exit={{ opacity: 0, scale: 0.8, x }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  drag={isCurrent ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.8}
                  onDragEnd={handleDragEnd}
                  className="absolute top-0 left-0 right-0 bottom-0 m-auto w-[80%] max-w-[320px] h-full rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-matte-black"
                  style={{ touchAction: "none" }}
                >
                  <img src={src} className="w-full h-full object-cover pointer-events-none" alt={`Memory ${i + 1}`} />
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          {/* Pagination Indicators */}
          <div className="absolute -bottom-10 left-0 right-0 flex justify-center gap-2">
            {images.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-rose-gold' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
