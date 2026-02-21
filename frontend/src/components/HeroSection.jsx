import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';

const HeroSection = () => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  // Event date: March 28, 2026 at 9 AM
  const eventDate = new Date('2026-03-28T09:00:00');

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const difference = eventDate - now;

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cream"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-gold/20"
        >
          <Heart size={40} fill="currentColor" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -10, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 right-16 text-blush/40"
        >
          <Heart size={30} fill="currentColor" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-40 left-20 text-gold/15"
        >
          <Heart size={50} fill="currentColor" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-60 right-10 text-blush/30"
        >
          <Heart size={35} fill="currentColor" />
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-6"
        >
          You're Invited
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text-heading leading-tight mb-6"
        >
          Our Family 'S' is Growing Again
          <span className="inline-block ml-2 text-blush">💕</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif italic text-xl sm:text-2xl text-text-light mb-12"
        >
          Shayan is getting promoted to Big Brother
        </motion.p>

        {/* Family photo placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto mb-12"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blush to-champagne opacity-50"></div>
          <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white shadow-gold">
            <img 
              src="https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/cqcuqzgf_IMG_4489.heic"
              alt="Family Christmas photo - Shayan with pregnant mom"
              className="w-full h-full object-cover"
              data-testid="hero-family-image"
            />
          </div>
          {/* Decorative ring */}
          <div className="absolute inset-0 rounded-full border-2 border-gold/30 scale-110"></div>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          data-testid="countdown-timer"
          className="mb-12"
        >
          <p className="font-accent text-text-light text-sm uppercase tracking-widest mb-4">
            Counting Down To The Celebration
          </p>
          <div className="flex justify-center gap-3 sm:gap-4">
            {[
              { value: countdown.days, label: 'Days' },
              { value: countdown.hours, label: 'Hours' },
              { value: countdown.minutes, label: 'Mins' },
              { value: countdown.seconds, label: 'Secs' },
            ].map((item, index) => (
              <div 
                key={item.label}
                className="countdown-box text-center"
              >
                <span className="block text-2xl sm:text-3xl font-serif text-text-heading">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="block text-xs font-accent text-text-light uppercase tracking-wider">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          onClick={scrollToNext}
          className="scroll-indicator inline-flex flex-col items-center text-gold hover:text-text-heading transition-colors cursor-pointer"
          data-testid="scroll-indicator"
        >
          <span className="font-accent text-xs uppercase tracking-widest mb-2">Discover Our Story</span>
          <ChevronDown size={24} />
        </motion.button>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent"></div>
    </section>
  );
};

export default HeroSection;
