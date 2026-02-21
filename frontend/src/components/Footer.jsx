import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer 
      data-testid="footer"
      className="py-12 bg-gradient-to-t from-blush/30 to-cream"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gold/30"></div>
            <Heart size={20} className="text-gold" fill="currentColor" />
            <div className="h-px w-16 bg-gold/30"></div>
          </div>

          {/* Main text */}
          <p className="font-serif text-xl sm:text-2xl text-text-heading mb-4">
            Made with love for our little princess
          </p>
          <p className="text-3xl mb-6">💖</p>

          {/* Event reminder */}
          <div className="inline-block px-6 py-3 bg-white/60 rounded-full border border-gold/20 mb-8">
            <p className="font-accent text-sm text-text-light uppercase tracking-wider">
              March 28, 2026 • Mangere Memorial Hall
            </p>
          </div>

          {/* Family names */}
          <p className="text-text-light text-sm">
            With love from our family to yours
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
