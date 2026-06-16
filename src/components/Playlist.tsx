import { motion } from 'motion/react';
import { Music } from 'lucide-react';

export default function Playlist() {
  return (
    <section className="py-32 bg-[#050505] relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-rose-gold tracking-[0.2em] text-xs font-semibold uppercase block mb-3">Soundtrack</span>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">Our Melody</h2>
            <p className="text-cream/60 leading-relaxed mb-8">
              Words sometimes fall short, but these songs speak everything my heart wants to say. A collection of melodies that will forever remind me of you.
            </p>

            <div className="flex items-end gap-1 h-8 opacity-70">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                  className="w-1.5 bg-rose-gold rounded-t-sm"
                />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          {/* Aesthetic Spotify Embed wrapper */}
          <div className="rounded-2xl p-4 glass relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-rose-gold/5 via-transparent to-transparent opacity-50 block pointer-events-none" />
            <iframe 
              src="https://open.spotify.com/embed/playlist/3xeCiZJ7imuVieVYIWNSYQ?utm_source=generator&theme=0" 
              width="100%" 
              height="352" 
              frameBorder="0" 
              allowFullScreen={false}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
              className="rounded-xl relative z-10"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
