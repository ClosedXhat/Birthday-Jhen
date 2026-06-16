import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Music, Heart, Upload, Trash2, Check, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

// --- Native IndexedDB helper for audio files ---
const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('BirthdayAudioDB', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('audio')) {
        db.createObjectStore('audio');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const saveAudioToDB = async (file: Blob): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('audio', 'readwrite');
    const store = transaction.objectStore('audio');
    const request = store.put(file, 'bg-song');
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

const getAudioFromDB = async (): Promise<Blob | null> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('audio', 'readonly');
      const store = transaction.objectStore('audio');
      const request = store.get('bg-song');
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.warn("IndexedDB not supported or accessible in this context:", e);
    return null;
  }
};

const deleteAudioFromDB = async (): Promise<void> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('audio', 'readwrite');
      const store = transaction.objectStore('audio');
      const request = store.delete('bg-song');
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.warn("Could not delete from DB:", e);
  }
};

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [volume, setVolume] = useState(0.40);
  const [isMuted, setIsMuted] = useState(false);
  const [audioSourceType, setAudioSourceType] = useState<'server' | 'custom'>('server');
  const [customFileName, setCustomFileName] = useState<string>('');
  
  // Gatekeeper state to ensure user interaction unlocks autoplay
  const [hasInteracted, setHasInteracted] = useState(false);

  // In-memory Blob URL for the audio stream
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [audioErrorMsg, setAudioErrorMsg] = useState<string>('');

  // Combined fetch & DB initialization
  useEffect(() => {
    let active = true;
    let localBlobUrl: string | null = null;

    const setupAudio = async () => {
      try {
        setIsLoading(true);
        setAudioErrorMsg('');

        // 1. Try loading cached user song from IndexedDB first
        const cachedBlob = await getAudioFromDB();
        if (cachedBlob && active) {
          localBlobUrl = URL.createObjectURL(cachedBlob);
          setAudioUrl(localBlobUrl);
          setAudioSourceType('custom');
          setCustomFileName('Your Uploaded Song');
          setIsLoading(false);
          console.log("Successfully restored custom audio from IndexedDB:", localBlobUrl);
          return;
        }

        // 2. Fallback: Proactively try multiple server-side endpoints
        // Endpoints to probe in priority order
        const endpoints = [
          '/background-audio.mp3.mp3', // Current candidate
          '/background-audio.mp3',     // Traditional candidate
        ];

        let success = false;
        for (const endpoint of endpoints) {
          if (!active) return;
          try {
            console.log(`Checking server endpoint: ${endpoint}`);
            const response = await fetch(endpoint, {
              method: 'HEAD', // HEAD request is tiny and quick to test if resource exists
            });

            if (response.ok) {
              // Fetch the actual body once verified
              console.log(`Found live server track at ${endpoint}. Preloading...`);
              const fileResponse = await fetch(endpoint, { credentials: 'same-origin' });
              const blob = await fileResponse.blob();
              
              if (active) {
                localBlobUrl = URL.createObjectURL(blob);
                setAudioUrl(localBlobUrl);
                setAudioSourceType('server');
                setIsLoading(false);
                success = true;
                console.log(`Preloaded standard server track from ${endpoint}`);
              }
              break;
            }
          } catch (e) {
            console.warn(`Endpoint check failed for ${endpoint}:`, e);
          }
        }

        if (!success && active) {
          // If all fails, fall back to direct local path and let browser do native load
          console.warn("Proactive preloading failed. Falling back to direct URL binding.");
          setAudioUrl('/background-audio.mp3.mp3'); 
          setIsLoading(false);
        }

      } catch (err) {
        if (!active) return;
        console.error("Audio system bootstrap failure:", err);
        setAudioUrl('/background-audio.mp3.mp3');
        setIsLoading(false);
      }
    };

    setupAudio();

    return () => {
      active = false;
      if (localBlobUrl) {
        URL.revokeObjectURL(localBlobUrl);
      }
    };
  }, []);

  // Sync volume level and muted states with the HTML5 audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Try playing when interaction is unlocked and audio source becomes available
  useEffect(() => {
    if (hasInteracted && audioUrl && audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.warn("Play deferred on source load:", err.message);
        });
    }
  }, [hasInteracted, audioUrl]);

  // Handle auto-starting on any layout click/touch for proactive browser compliance
  useEffect(() => {
    if (hasInteracted) return;

    const tryAutoplay = () => {
      handleUnlockPlay();
    };

    document.addEventListener('click', tryAutoplay);
    document.addEventListener('touchstart', tryAutoplay);

    return () => {
      document.removeEventListener('click', tryAutoplay);
      document.removeEventListener('touchstart', tryAutoplay);
    };
  }, [hasInteracted, audioUrl]);

  // Unlock audio engine upon first valid user interaction (click Open or click page)
  const handleUnlockPlay = () => {
    if (hasInteracted) return;
    setHasInteracted(true);
    
    const audio = audioRef.current;
    if (audio) {
      audio.play()
        .then(() => {
          setIsPlaying(true);
          console.log("Background audio started playing successfully on user interaction.");
        })
        .catch((err) => {
          console.warn("Autoplay gesture blocked or deferred by browser constraints:", err.message);
          setIsPlaying(false);
        });
    }
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    // Explicit click counts as user interaction
    setHasInteracted(true);
    
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.error("Playback failed upon play action:", err.message);
            setAudioErrorMsg("No supported sources found or audio device error.");
            setIsPlaying(false);
          });
      }
    }
  };

  // Custom File Uploader Event Handler
  const handleLocalAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      setAudioErrorMsg('');
      
      // Save original file to IndexedDB for continuous persistence
      await saveAudioToDB(file);
      
      // Set name
      setCustomFileName(file.name);
      setAudioSourceType('custom');

      // Create browser URL
      const fileBlobUrl = URL.createObjectURL(file);
      setAudioUrl(fileBlobUrl);
      setIsLoading(false);
      
      // Autoplay immediately
      setHasInteracted(true);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play()
            .then(() => {
              setIsPlaying(true);
              console.log("Custom uploaded audio is now playing.");
            })
            .catch(err => {
              console.warn("Autoplay for uploaded file was caught:", err.message);
            });
        }
      }, 100);

    } catch (err: any) {
      console.error("Failed to upload and store audio file:", err);
      setAudioErrorMsg("Failed to process your file. Please try a standard MP3 file.");
      setIsLoading(false);
    }
  };

  const handleResetToDefault = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Restore the default background soundtrack?")) {
      try {
        setIsLoading(true);
        await deleteAudioFromDB();
        
        // Reload page to re-evaluate server assets naturally
        window.location.reload();
      } catch (err) {
        console.warn("Reset failed, fall back directly:", err);
        setAudioUrl('/background-audio.mp3.mp3');
        setAudioSourceType('server');
        setIsLoading(false);
      }
    }
  };

  const triggerLoaderUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  return (
    <div id="ambient-audio-subsystem">
      {/* HTML5 standard Audio block managed directly by the JSX tree */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          onError={(e) => {
            console.warn("Background audio playlist source encountered a load warning:", e);
            setAudioErrorMsg("The loaded audio source could not be played. Click 'Upload Song' below to supply an audio file directly!");
          }}
        />
      )}

      {/* Hidden file input for custom uploads */}
      <input 
        type="file"
        ref={fileInputRef}
        onChange={handleLocalAudioUpload}
        accept="audio/mp3, audio/*"
        className="hidden"
        id="hidden-custom-audio-uploader"
      />

      {/* 1. CINEMATIC INTERACTIVE ENTRY GATEWAY */}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeInOut" } }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#070709]"
            id="romantic-curtain-gateway"
          >
            {/* Ambient background glow ring */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(205,162,145,0.08)_0%,transparent_70%)] pointer-events-none" />

            <div className="relative z-10 max-w-lg px-6 text-center flex flex-col items-center">
              {/* Pulsing Elegant Rose Gold Heart */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-rose-gold/10 flex items-center justify-center text-rose-gold mb-8 shadow-[0_0_30px_rgba(205,162,145,0.2)]"
              >
                <Heart className="w-8 h-8 fill-rose-gold" />
              </motion.div>

              {/* Title Header */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="font-serif text-3xl md:text-5xl text-cream tracking-wide mb-4"
              >
                Happy Birthday, Jhen!!
              </motion.h1>

              {/* Heartfelt Quote */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="text-cream/70 font-light italic text-base md:text-lg mb-8 tracking-widest max-w-sm"
              >
                "A special experience created just for my baby on her special day. . ."
              </motion.p>

              {/* Interactive Audio Option Inside Gateway */}
              <div className="flex flex-col items-center gap-4 mb-6">
                {/* Main Trigger Button */}
                <motion.button
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(205,162,145,0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleUnlockPlay}
                  className="px-8 py-3.5 bg-rose-gold hover:bg-rose-gold/90 text-[#070709] rounded-full text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl cursor-pointer"
                  id="enter-love-letter-btn"
                >
                  Enter Experience
                </motion.button>

                {/* Option to upload right away */}
                <button
                  type="button"
                  onClick={triggerLoaderUpload}
                  className="text-xs text-cream/60 hover:text-rose-gold underline transition-colors focus:outline-none"
                >
                  {audioSourceType === 'custom' 
                    ? `✓ Custom loaded: ${customFileName.substring(0, 20)}...` 
                    : "Or upload your preferred MP3 background song"}
                </button>
              </div>
              
              <p className="text-[10px] text-cream/40 uppercase tracking-widest">
                Safe-locks in premium audio soundtrack
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MUSIC FLOATING CONTROLS (Always available at bottom right once entered) */}
      <div 
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        id="ambient-soundtrack-control-container"
      >
        {/* Expanded Hover Controls */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 15, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex flex-col gap-2.5 bg-black/85 border border-white/10 backdrop-blur-md py-3 px-4 rounded-2xl shadow-2xl text-cream min-w-[240px]"
              id="audio-controls-popover"
            >
              {/* Header Status */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  <Music className={cn("w-3.5 h-3.5 text-rose-gold shrink-0", isPlaying && "animate-spin")} style={{ animationDuration: '6s' }} />
                  <span className="text-[10px] uppercase tracking-wider font-mono text-cream/90 truncate max-w-[120px]">
                    {audioSourceType === 'custom' ? customFileName : "Birthday Song"}
                  </span>
                </div>
                
                <span className="text-[8px] bg-rose-gold/20 text-rose-gold px-1.5 py-0.5 rounded-full uppercase tracking-wider font-mono shrink-0">
                  {audioSourceType === 'custom' ? "Custom" : "Official"}
                </span>
              </div>

              {/* Slider & Mute controls */}
              <div className="flex items-center justify-between gap-3 font-mono text-xs">
                <button 
                  onClick={toggleMute}
                  className="text-cream/70 hover:text-rose-gold transition-colors shrink-0"
                  title={isMuted ? "Unmute" : "Mute"}
                  id="volume-mute-toggle-btn"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-gold/80" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-full accent-rose-gold h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  title="Adjust background volume"
                  id="volume-slider-bar"
                />
              </div>

              {/* Action Buttons: Custom uploader tool */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                <button
                  type="button"
                  onClick={triggerLoaderUpload}
                  className="flex items-center gap-1 text-[10px] font-medium bg-white/10 hover:bg-rose-gold hover:text-black hover:scale-[1.02] active:scale-[0.98] transition-all px-2.5 py-1 rounded-full text-cream uppercase tracking-wider cursor-pointer"
                >
                  <Upload className="w-2.5 h-2.5" />
                  Upload MP3
                </button>

                {audioSourceType === 'custom' && (
                  <button
                    type="button"
                    onClick={handleResetToDefault}
                    className="flex items-center gap-1 text-[10px] font-medium bg-red-950/40 hover:bg-red-900 border border-red-900/30 text-red-300 transition-colors px-2.5 py-1 rounded-full uppercase tracking-wider cursor-pointer"
                    title="Reset to default background audio"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    Reset
                  </button>
                )}
              </div>

              {/* Error indicator, if any */}
              {audioErrorMsg && (
                <div className="text-[9px] text-red-300/95 leading-normal mt-1 border-t border-red-900/40 pt-1 font-mono">
                  ⚠ {audioErrorMsg}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Play/Pause Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className={cn(
            "relative w-12 h-12 rounded-full glass border shadow-xl transition-all duration-500 flex items-center justify-center overflow-hidden shrink-0 group cursor-pointer",
            isPlaying 
              ? "border-rose-gold/50 bg-rose-gold/10" 
              : "border-white/10 bg-white/5 hover:border-rose-gold/30 hover:bg-white/10"
          )}
          title={isPlaying ? "Pause music" : "Play music"}
          id="soundtrack-master-play-btn"
        >
          {isPlaying ? (
            <div className="absolute inset-0 flex items-center justify-center gap-0.5 opacity-95">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ["4px", "16px", "8px", "12px", "4px"] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut"
                  }}
                  className="w-0.5 bg-rose-gold rounded-full"
                />
              ))}
            </div>
          ) : (
            <VolumeX className="w-5 h-5 text-cream/40 group-hover:text-cream/90 transition-colors duration-500" strokeWidth={1.5} />
          )}
          
          {!isPlaying && (
            <div 
              className="absolute inset-0 rounded-full border border-rose-gold/20 animate-ping opacity-25" 
              style={{ animationDuration: '3s' }} 
            />
          )}
        </motion.button>
      </div>
    </div>
  );
}
