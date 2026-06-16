import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden bg-matte-black">
      {/* Background with abstract dark elegant purple texture */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 4, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop")' }}
        />
        {/* Gradients to merge image into the background canvas softly */}
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-matte-black to-transparent" />
        
        {/* Soft glowing accents focused in the center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-3xl h-[60vw] max-h-[3xl] bg-rose-gold/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 w-full max-w-5xl mx-auto mt-12 md:mt-20">
        <motion.div
           initial={{ opacity: 0, height: 0 }}
           animate={{ opacity: 1, height: "80px" }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="w-[1px] bg-gradient-to-b from-transparent via-rose-gold/40 to-transparent mx-auto mb-10"
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="text-rose-gold text-xs tracking-widest uppercase mb-8 font-light"
        >
          A Birthday Celebration
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-[7rem] leading-tight tracking-tight text-cream mb-10"
        >
          Happy <span className="italic font-light text-rose-gold/90">Birthday</span><br />
          <span className="block mt-2">Jhen.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
          className="max-w-xl text-cream/70 font-light text-base md:text-lg mb-20 leading-relaxed px-4"
        >
          Celebrating your special day, my love. Here's to the amazing person you are, and all the beautiful moments we've yet to share together, baby.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
          onClick={() => {
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
          }}
          className="group flex flex-col items-center gap-4 text-cream/40 hover:text-rose-gold transition-colors duration-500 cursor-pointer p-4"
        >
          <span className="uppercase tracking-[0.2em] text-[10px] font-medium transition-all duration-300">Begin</span>
          <ChevronDown className="w-5 h-5 animate-bounce group-hover:drop-shadow-[0_0_8px_rgba(196,164,227,0.5)]" strokeWidth={1} />
        </motion.button>
      </div>
    </section>
  );
}
