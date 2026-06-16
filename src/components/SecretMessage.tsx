import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock } from 'lucide-react';

export default function SecretMessage() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const secretWord = "Chenemi"; // You can change this to anything!

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.toLowerCase().trim() === secretWord.toLowerCase()) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
      setPasscode("");
    }
  };

  return (
    <section className="py-32 bg-[#030303] flex items-center justify-center min-h-[60vh] relative border-t border-white/5">
      <div className="max-w-xl mx-auto px-6 w-full text-center relative z-10">
        
        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full glass flex items-center justify-center mb-8">
                <Lock className="w-6 h-6 text-rose-gold opacity-80" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-cream mb-2">A Secret For You</h3>
              <p className="text-sm tracking-widest uppercase text-cream/40 mb-10">Enter the magic word</p>

              <form onSubmit={handleSubmit} className="w-full relative">
                <input 
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Password..."
                  className="w-full bg-white/5 border-b border-rose-gold/30 text-center py-4 text-cream font-mono tracking-widest outline-none focus:border-rose-gold transition-colors duration-300 placeholder:text-cream/20"
                />
                <motion.div 
                  animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className="mt-4 h-6 text-red-400 text-xs tracking-widest uppercase"
                >
                  {error ? "Incorrect... try again" : ""}
                </motion.div>
                <div className="flex justify-center hidden">
                  <button type="submit">Submit</button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-rose-gold/10 flex items-center justify-center mb-8 border border-rose-gold/20 shadow-[0_0_30px_rgba(205,162,145,0.2)]">
                <Unlock className="w-6 h-6 text-rose-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-cream mb-6 italic">Happy Birthday once again, my love!</h3>
              <p className="text-cream/60 leading-relaxed max-w-md mx-auto">
                Thank you for being such an incredible part of my life, baby. This year is yours, and I will always strive to make every day feel just as special as you are to me.
              </p>
              <p className="text-rose-gold/80 font-serif italic text-lg mt-10">
                End.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
