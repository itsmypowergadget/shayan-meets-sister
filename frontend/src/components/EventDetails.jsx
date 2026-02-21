import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

const EventDetails = () => {
  const details = [
    {
      icon: Calendar,
      label: "Date",
      value: "Saturday, March 28th, 2026"
    },
    {
      icon: Clock,
      label: "Time",
      value: "9:00 AM to 12:00 PM"
    },
    {
      icon: MapPin,
      label: "Venue",
      value: "Mangere Memorial Hall",
      subtext: "Domain Road, Māngere Bridge, Auckland 2022"
    },
    {
      icon: Sparkles,
      label: "Dress Code",
      value: "Authentic Wear",
      subtext: "Traditional attire encouraged"
    }
  ];

  return (
    <section 
      data-testid="event-details-section"
      className="py-20 sm:py-28 bg-gradient-to-b from-cream via-blush/10 to-cream"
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
          <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4">
            Save The Date
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading">
            Join Us in Celebration
          </h2>
        </motion.div>

        {/* Event card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-3xl p-8 sm:p-12 shadow-gold"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {details.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                  data-testid={`event-${item.label.toLowerCase()}`}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-accent text-sm text-text-light uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg sm:text-xl text-text-heading">
                      {item.value}
                    </p>
                    {item.subtext && (
                      <p className="text-text-light text-sm mt-1">
                        {item.subtext}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 pt-8 border-t border-gold/20"
          >
            <div className="rounded-2xl overflow-hidden h-48 sm:h-64 bg-champagne/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3188.5768687456326!2d174.78936797649397!3d-36.97144477220846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d4a4a1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sMangere%20Memorial%20Hall!5e0!3m2!1sen!2snz!4v1616161616161!5m2!1sen!2snz"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Event Location Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="text-center text-text-light text-sm mt-4">
              Click the map for directions
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
