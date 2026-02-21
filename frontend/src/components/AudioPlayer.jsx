import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [audioReady, setAudioReady] = useState(false);
  const audioRef = useRef(null);

  // Soft piano lullaby - using a reliable source
  const audioSrc = "https://www.bensound.com/bensound-music/bensound-littleidea.mp3";

  useEffect(() => {
    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // Set a comfortable volume
      
      const handleCanPlay = () => setAudioReady(true);
      const handleError = (e) => {
        console.log('Audio error:', e);
        setAudioReady(false);
      };
      
      audioRef.current.addEventListener('canplaythrough', handleCanPlay);
      audioRef.current.addEventListener('error', handleError);
      
      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('canplaythrough', handleCanPlay);
          audioRef.current.removeEventListener('error', handleError);
        }
      };
    }
  }, []);

  const togglePlay = async () => {
    if (audioRef.current) {
      try {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch (error) {
        console.log('Playback error:', error);
        // Try to load and play again
        audioRef.current.load();
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (e) {
          console.log('Retry failed:', e);
        }
      }
    }
  };

  return (
    <>
      <audio 
        ref={audioRef} 
        src={audioSrc} 
        loop 
        preload="auto"
        crossOrigin="anonymous"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-50"
      >
        {/* Tooltip */}
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-gold/20">
              <p className="text-text-primary text-sm">
                🎵 Play soft music
              </p>
            </div>
          </motion.div>
        )}

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className="music-btn"
          data-testid="music-toggle-button"
          aria-label={isPlaying ? "Mute music" : "Play music"}
        >
          {isPlaying ? (
            <Volume2 size={24} className="text-gold" />
          ) : (
            <VolumeX size={24} className="text-text-light" />
          )}
          
          {/* Playing indicator */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-gold"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.button>
      </motion.div>
    </>
  );
};

export default AudioPlayer;
