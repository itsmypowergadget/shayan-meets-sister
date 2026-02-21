import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import Confetti from 'react-confetti';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const rsvpSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  guests: z.coerce.number().min(1).max(10),
  dietary: z.string().optional(),
  message: z.string().optional()
});

const RSVPForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      guests: 1
    }
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await axios.post(`${API_URL}/rsvp`, data);
      setIsSubmitted(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      reset();
    } catch (error) {
      console.error('Error submitting RSVP:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section 
      data-testid="rsvp-section"
      className="py-20 sm:py-28 bg-cream relative"
    >
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={200}
          colors={['#f8d7da', '#d4af37', '#f7e7ce', '#ffffff']}
        />
      )}

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4">
            We'd Love To See You
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading">
            RSVP
          </h2>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-3xl p-8 sm:p-10 shadow-soft"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                data-testid="rsvp-form"
              >
                {/* Name */}
                <div>
                  <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                    data-testid="rsvp-name-input"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Number of guests */}
                <div>
                  <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                    Number of Guests
                  </label>
                  <select
                    {...register('guests')}
                    className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary transition-all"
                    data-testid="rsvp-guests-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                {/* Dietary requirements */}
                <div>
                  <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                    Dietary Requirements
                  </label>
                  <input
                    {...register('dietary')}
                    type="text"
                    placeholder="Vegetarian, allergies, etc."
                    className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all"
                    data-testid="rsvp-dietary-input"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block font-accent text-sm text-text-light uppercase tracking-wider mb-2">
                    Message for Baby
                  </label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    placeholder="Write a sweet message for the little one..."
                    className="w-full bg-white/50 border border-gold/30 focus:border-gold focus:ring-1 focus:ring-gold rounded-xl px-4 py-3 text-text-primary placeholder:text-text-light/50 transition-all resize-none"
                    data-testid="rsvp-message-input"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gold text-white hover:bg-[#c5a028] rounded-full px-8 py-4 font-accent uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-gold/30 flex items-center justify-center gap-2 disabled:opacity-70"
                  data-testid="rsvp-submit-button"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send RSVP
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-8 form-success"
                data-testid="rsvp-success"
              >
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-text-heading mb-4">
                  Thank You!
                </h3>
                <p className="text-text-primary text-lg mb-6">
                  We're so excited to celebrate with you!
                </p>
                <p className="text-text-light">
                  See you on March 28th, 2026 💕
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-gold hover:text-text-heading font-accent text-sm uppercase tracking-wider transition-colors"
                  data-testid="rsvp-another-button"
                >
                  Submit another RSVP
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPForm;
