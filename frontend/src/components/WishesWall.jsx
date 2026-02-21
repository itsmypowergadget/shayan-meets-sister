import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Heart, Calendar, Sparkles, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const WishesWall = () => {
  const [wishes, setWishes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    try {
      const response = await axios.get(`${API_URL}/wishes`);
      setWishes(response.data);
    } catch (error) {
      console.error('Error fetching wishes:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await axios.post(`${API_URL}/wishes`, data);
      await fetchWishes();
      reset();
      setShowForm(false);
      setTimeout(() => setShowForm(true), 3000);
    } catch (error) {
      console.error('Error submitting wish:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section 
      data-testid="wishes-section"
      className="py-20 sm:py-28 bg-gradient-to-b from-cream via-blush/10 to-cream"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4">
            Share Your Love
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading mb-4">
            Baby Wishes Wall
          </h2>
          <p className="text-text-light max-w-xl mx-auto">
            Leave your wishes, predict her arrival date, or suggest a beautiful name!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {showForm ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass rounded-3xl p-8 shadow-soft space-y-5"
                  data-testid="wishes-form"
                >
                  {/* Name */}
                  <div>
                    <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      {...register('guest_name', { required: true })}
                      type="text"
                      placeholder="Enter your name"
                      className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                      data-testid="wish-name-input"
                    />
                  </div>

                  {/* Wish */}
                  <div>
                    <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                      Your Wish
                    </label>
                    <textarea
                      {...register('wish', { required: true })}
                      rows={3}
                      placeholder="Write your heartfelt wish..."
                      className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all resize-none"
                      data-testid="wish-message-input"
                    />
                  </div>

                  {/* Birth date prediction */}
                  <div>
                    <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                      <Calendar size={14} className="inline mr-2" />
                      Predicted Birth Date (Optional)
                    </label>
                    <input
                      {...register('predicted_date')}
                      type="date"
                      className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary transition-all"
                      data-testid="wish-date-input"
                    />
                  </div>

                  {/* Name suggestion */}
                  <div>
                    <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                      <Sparkles size={14} className="inline mr-2" />
                      Suggest a Name (Optional)
                    </label>
                    <input
                      {...register('suggested_name')}
                      type="text"
                      placeholder="What name do you suggest?"
                      className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                      data-testid="wish-name-suggestion-input"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gold text-white hover:bg-[#c5a028] rounded-full px-8 py-4 font-accent uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-gold/30 flex items-center justify-center gap-2 disabled:opacity-70"
                    data-testid="wish-submit-button"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Heart size={18} />
                        Send Wish
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-3xl p-8 shadow-soft text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-blush/50 flex items-center justify-center mx-auto mb-4">
                    <Heart size={30} className="text-gold" fill="currentColor" />
                  </div>
                  <p className="font-serif text-xl text-text-heading">Thank you for your wish!</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Wishes display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 max-h-[600px] overflow-y-auto pr-2"
            data-testid="wishes-list"
          >
            {wishes.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center">
                <Heart size={40} className="text-gold/30 mx-auto mb-4" />
                <p className="text-text-light">Be the first to leave a wish!</p>
              </div>
            ) : (
              wishes.map((wish, index) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow wish-card"
                  data-testid={`wish-card-${index}`}
                >
                  <p className="text-text-primary mb-4 leading-relaxed">
                    "{wish.wish}"
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-serif text-text-heading">— {wish.guest_name}</span>
                    <div className="flex gap-3 text-text-light">
                      {wish.predicted_date && (
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(wish.predicted_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      )}
                      {wish.suggested_name && (
                        <span className="flex items-center gap-1 text-gold">
                          <Sparkles size={12} />
                          {wish.suggested_name}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WishesWall;
