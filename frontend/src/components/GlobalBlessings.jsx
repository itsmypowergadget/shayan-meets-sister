import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, MapPin, Send, Heart, Loader2, Video } from 'lucide-react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const GlobalBlessings = () => {
  const [blessings, setBlessings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchBlessings();
  }, []);

  const fetchBlessings = async () => {
    try {
      const response = await axios.get(`${API_URL}/blessings`);
      setBlessings(response.data);
    } catch (error) {
      console.error('Error fetching blessings:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await axios.post(`${API_URL}/blessings`, data);
      await fetchBlessings();
      reset();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error submitting blessing:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section 
      data-testid="blessings-section"
      className="py-20 sm:py-28 bg-cream relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blush/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-champagne/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Globe size={20} className="text-gold" />
            <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm">
              From Afar
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading mb-4">
            Blessings From Around the World
          </h2>
          <p className="text-text-light max-w-xl mx-auto">
            For those who can't be with us in person, share your love from wherever you are
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-3xl p-8 shadow-soft">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    data-testid="blessing-form"
                  >
                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        {...register('name', { required: true })}
                        type="text"
                        placeholder="Enter your name"
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                        data-testid="blessing-name-input"
                      />
                    </div>

                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        <MapPin size={14} className="inline mr-1" />
                        Your Location
                      </label>
                      <input
                        {...register('location', { required: true })}
                        type="text"
                        placeholder="City, Country"
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                        data-testid="blessing-location-input"
                      />
                    </div>

                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        Your Blessing
                      </label>
                      <textarea
                        {...register('message', { required: true })}
                        rows={4}
                        placeholder="Share your heartfelt blessing..."
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all resize-none"
                        data-testid="blessing-message-input"
                      />
                    </div>

                    {/* Video upload placeholder */}
                    <div className="p-4 border-2 border-dashed border-gold/30 rounded-xl text-center">
                      <Video size={24} className="text-gold/50 mx-auto mb-2" />
                      <p className="text-text-light text-sm">Video message coming soon!</p>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gold text-white hover:bg-[#c5a028] rounded-full px-8 py-4 font-accent uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-gold/30 flex items-center justify-center gap-2 disabled:opacity-70"
                      data-testid="blessing-submit-button"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Blessing
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-blush/50 flex items-center justify-center mx-auto mb-4">
                      <Heart size={30} className="text-gold" fill="currentColor" />
                    </div>
                    <p className="font-serif text-xl text-text-heading">Blessing received!</p>
                    <p className="text-text-light mt-2">Thank you for your love 💕</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Blessings display */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2" data-testid="blessings-list">
              {blessings.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center">
                  <Globe size={40} className="text-gold/30 mx-auto mb-4" />
                  <p className="text-text-light">Be the first to send a blessing from afar!</p>
                </div>
              ) : (
                blessings.map((blessing, index) => (
                  <motion.div
                    key={blessing.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow"
                    data-testid={`blessing-card-${index}`}
                  >
                    <p className="text-text-primary mb-4 leading-relaxed italic">
                      "{blessing.message}"
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-text-heading">— {blessing.name}</span>
                      <span className="flex items-center gap-1 text-gold text-sm">
                        <MapPin size={14} />
                        {blessing.location}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GlobalBlessings;
