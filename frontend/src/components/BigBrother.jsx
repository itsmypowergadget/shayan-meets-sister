import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const BigBrother = () => {
  return (
    <section 
      data-testid="big-brother-section"
      className="py-20 sm:py-28 bg-cream relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-blush/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-champagne/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4">
            Meet The Big Brother
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading">
            Her First Best Friend
          </h2>
        </motion.div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-full border-2 border-dashed border-gold/30 animate-spin" style={{ animationDuration: '30s' }}></div>
              
              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-white shadow-gold">
                <img 
                  src="https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/jbghzgb2_IMG_5140.png"
                  alt="Jerry and Tuffy - Shayan and Baby S"
                  className="w-full h-full object-cover"
                  data-testid="big-brother-image"
                />
              </div>

              {/* Floating hearts */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 text-blush"
              >
                <Heart size={24} fill="currentColor" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-2 -left-4 text-gold"
              >
                <Heart size={20} fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>

          {/* Message card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 max-w-lg"
          >
            <div className="glass rounded-3xl p-8 sm:p-10 shadow-soft">
              {/* Quote marks */}
              <div className="text-gold/30 text-6xl font-serif leading-none mb-4">"</div>
              
              <p className="font-serif text-xl sm:text-2xl text-text-heading leading-relaxed italic mb-6">
                Hi little sister.
              </p>
              
              <p className="text-text-primary text-lg leading-relaxed mb-4">
                I will share my toys <span className="text-text-light">(sometimes)</span>.
              </p>
              
              <p className="text-text-primary text-lg leading-relaxed mb-6">
                I will protect you <span className="font-semibold text-text-heading">always</span>.
              </p>

              {/* Signature */}
              <div className="flex items-center gap-4 pt-4 border-t border-gold/20">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/n456ynug_IMG_5137.png"
                    alt="Shayan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg text-text-heading">Shayan (Jerry)</p>
                  <p className="font-accent text-sm text-gold uppercase tracking-wider">Big Brother to Tuffy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BigBrother;
