import { motion } from 'framer-motion';
import { Heart, Star, Crown, Baby } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    icon: Baby,
    title: "Shayan's Arrival",
    date: "2022",
    description: "Our beautiful journey as parents began when Shayan came into our lives.",
    image: "https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/n456ynug_IMG_5137.png"
  },
  {
    id: 2,
    icon: Heart,
    title: "Our Beautiful Journey as Three",
    date: "2022 - 2025",
    description: "Adventures, laughter, and countless memories as a family of three.",
    image: "https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/u58coolc_IMG_5136.png"
  },
  {
    id: 3,
    icon: Star,
    title: "The Surprise News",
    date: "Christmas 2025",
    description: "A magical Christmas gift — news that our family is about to grow!",
    image: "https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/nrqph8wq_IMG_5141.png"
  },
  {
    id: 4,
    icon: Crown,
    title: "Baby Girl on the Way",
    date: "2026",
    description: "A little princess is joining us. Shayan can't wait to be a big brother!",
    image: "https://customer-assets.emergentagent.com/job_shayan-meets-sister/artifacts/4labbv22_IMG_5139.png"
  }
];

const Timeline = () => {
  return (
    <section 
      id="timeline" 
      data-testid="timeline-section"
      className="py-20 sm:py-28 bg-gradient-to-b from-cream via-blush/20 to-cream"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4">
            Our Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-heading">
            From Three to Four
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-gold/40 to-transparent"></div>
          
          {/* Vertical line - mobile */}
          <div className="md:hidden absolute left-6 w-0.5 h-full bg-gradient-to-b from-transparent via-gold/40 to-transparent"></div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-20">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  data-testid={`timeline-item-${item.id}`}
                >
                  {/* Mobile icon */}
                  <div className="md:hidden absolute left-4 -translate-x-1/2 w-5 h-5 rounded-full bg-gold flex items-center justify-center shadow-lg z-10">
                    <Icon size={12} className="text-white" />
                  </div>

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-40px)] ${isEven ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                    <span className="font-accent text-gold text-sm uppercase tracking-wider">
                      {item.date}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-text-heading mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-text-primary text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Desktop icon */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-2 border-gold items-center justify-center shadow-gold z-10">
                    <Icon size={20} className="text-gold" />
                  </div>

                  {/* Image */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-40px)] ${isEven ? 'md:pl-8' : 'md:pr-8'}`}>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-blush/30 rounded-2xl transform rotate-3 group-hover:rotate-1 transition-transform duration-300"></div>
                      <div className="relative overflow-hidden rounded-2xl border border-gold/20 shadow-soft">
                      <img 
                          src={item.image}
                          alt={item.title}
                          className="w-full h-72 sm:h-80 object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
