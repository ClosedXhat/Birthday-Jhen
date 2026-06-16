import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const timelineEvents = [
  {
    year: "Chapter I",
    title: "The Beginning",
    description: "It's crazy how all this started because I decided to just test an application and see what the fuss is all about.",
    image: "public/13.jpg"
  },
  {
    year: "Chapter II",
    title: "Daily Snapchat Conversations",
    description: "Hours feeling like seconds. Learning every little detail about each other under the quiet glow of the night.",
    image: "public/15.jpg"
  },
  {
    year: "Chapter III",
    title: "Exploring Together",
    description: "From spontaneous late-night watching crazy nollywood movies to getting lost in discovering each other. Every moment is perfect with you, baby.",
    image: "public/16.jpg"
  },
  {
    year: "Chapter IV",
    title: "Still Growing",
    description: "Days and months pass, but the feeling remains exactly the same. Just as intriguing as the first day. Keep smiling, my love.",
    image: "public/18.jpg"
  }
];

export default function Timeline() {
  return (
    <section className="relative py-32 md:py-48 w-full bg-matte-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-20">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="text-center mb-32 md:mb-48"
        >
          <span className="text-rose-gold text-xs tracking-[0.2em] uppercase font-light mb-6 block">The Journey</span>
          <h2 className="font-serif text-5xl md:text-7xl text-cream tracking-tight">Our Story</h2>
        </motion.div>

        <div className="space-y-40 md:space-y-56 relative">
          {/* Tree Line mobile */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-rose-gold/20 via-gold/40 to-rose-gold/20 md:hidden shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
          {/* Tree Line desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-rose-gold/20 via-gold/40 to-rose-gold/20 shadow-[0_0_10px_rgba(212,175,55,0.2)]" />

          {timelineEvents.map((event, index) => (
            <div key={index} className="relative flex flex-col md:flex-row items-center w-full group gap-12 lg:gap-24 pl-8 md:pl-0">
              
              {/* Timeline Tree Node */}
              <div className="absolute left-0 md:left-1/2 top-4 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-matte-black border-[1px] border-gold z-20 transition-all duration-500 group-hover:scale-125 group-hover:bg-rose-gold/40 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
              
              {/* Content Side */}
              <div className={cn(
                "w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left z-10",
                index % 2 === 0 ? "md:order-1" : "md:order-2 md:items-end md:text-right"
              )}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-md"
                >
                  <span className="text-rose-gold/60 text-xs tracking-widest uppercase font-light mb-4 block">
                    {event.year}
                  </span>
                  <h3 className="font-serif text-3xl md:text-5xl text-cream mb-6 md:mb-8 tracking-wide leading-tight">{event.title}</h3>
                  <p className="text-cream/60 leading-relaxed text-base md:text-lg font-light">
                    {event.description}
                  </p>
                </motion.div>
              </div>

              {/* Image Side */}
              <div className={cn(
                "w-full md:w-1/2 relative z-10",
                index % 2 === 0 ? "md:order-2" : "md:order-1"
              )}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl md:rounded-[2rem]"
                >
                  <div className="w-full h-full overflow-hidden">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="w-full h-full bg-cover bg-center transition-transform duration-[2s] ease-out"
                      style={{ backgroundImage: `url(${event.image})` }}
                    />
                  </div>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
