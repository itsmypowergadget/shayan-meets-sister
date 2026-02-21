import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Send, Heart, Loader2, Clock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const FutureVault = () => {
  const [messageCount, setMessageCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchMessageCount();
  }, []);

  const fetchMessageCount = async () => {
    try {
      const response = await axios.get(`${API_URL}/future-messages/count`);
      setMessageCount(response.data.count);
    } catch (error) {
      console.error('Error fetching message count:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await axios.post(`${API_URL}/future-messages`, data);
      await fetchMessageCount();
      reset();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error('Error submitting future message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section 
      data-testid="future-vault-section"
      className="py-20 sm:py-28 bg-gradient-to-b from-cream via-champagne/20 to-cream relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Clock size={20} className="text-gold" />
            <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm">
              Time Capsule
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading mb-4">
            Future Message Vault
          </h2>
          <p className="text-text-light max-w-xl mx-auto">
            Write a message that will be saved and unlocked when she turns 18 in 2044
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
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
                    data-testid="future-message-form"
                  >
                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        {...register('sender_name', { required: true })}
                        type="text"
                        placeholder="Enter your name"
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                        data-testid="future-name-input"
                      />
                    </div>

                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        Your Relationship
                      </label>
                      <input
                        {...register('relationship')}
                        type="text"
                        placeholder="Aunt, Uncle, Family Friend..."
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                        data-testid="future-relationship-input"
                      />
                    </div>

                    <div>
                      <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                        Message for Her 18th Birthday
                      </label>
                      <textarea
                        {...register('message', { required: true })}
                        rows={5}
                        placeholder="Write something special for her to read in 18 years..."
                        className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all resize-none"
                        data-testid="future-message-input"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gold text-white hover:bg-[#c5a028] rounded-full px-8 py-4 font-accent uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-gold/30 flex items-center justify-center gap-2 disabled:opacity-70"
                      data-testid="future-submit-button"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sealing...
                        </>
                      ) : (
                        <>
                          <Lock size={18} />
                          Seal Message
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
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                      <Lock size={30} className="text-gold" />
                    </div>
                    <p className="font-serif text-xl text-text-heading">Message Sealed!</p>
                    <p className="text-text-light mt-2">
                      It will be unlocked in 2044 💕
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Vault visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <div className="relative">
              {/* Vault door */}
              <motion.div
                animate={{ 
                  rotateY: [0, 5, 0],
                  scale: [1, 1.02, 1]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-64 h-80 sm:w-72 sm:h-96 rounded-3xl bg-gradient-to-br from-champagne to-blush border-4 border-gold/30 shadow-gold flex flex-col items-center justify-center vault-locked"
              >
                {/* Lock icon */}
                <div className="w-20 h-20 rounded-full bg-white/80 flex items-center justify-center mb-6 shadow-lg">
                  <Lock size={36} className="text-gold" />
                </div>

                {/* Message count */}
                <p className="font-serif text-4xl sm:text-5xl text-text-heading mb-2">
                  {messageCount}
                </p>
                <p className="font-accent text-sm text-text-light uppercase tracking-wider">
                  Messages Sealed
                </p>

                {/* Unlock date */}
                <div className="mt-8 px-6 py-3 bg-white/60 rounded-full">
                  <p className="font-accent text-xs text-gold uppercase tracking-wider flex items-center gap-2">
                    <Unlock size={12} />
                    Opens in 2044
                  </p>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 text-gold/40"
              >
                <Heart size={24} fill="currentColor" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 text-blush"
              >
                <Heart size={20} fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FutureVault;
