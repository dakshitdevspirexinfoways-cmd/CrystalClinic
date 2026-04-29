import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Riya Patel",
      text: "The laser hair removal treatment was completely painless. The staff is highly professional, and the clinic is exceptionally clean.",
      service: "Laser Hair Removal",
      rating: 5
    },
    {
      id: 2,
      name: "Amit Shah",
      text: "I saw visible results after just two PRP sessions. Dr. Patel explained the entire process thoroughly. Highly recommended for hair loss.",
      service: "PRP Therapy",
      rating: 5
    },
    {
      id: 3,
      name: "Sneha Desai",
      text: "My skin has never looked better! The Hydrafacial gave me an instant glow before my wedding. Thank you Crystal Clinic!",
      service: "Skin Rejuvenation",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative bg-gray-50 overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight"
            >
              {t('testimonials.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-lg font-medium"
            >
              {t('testimonials.subtitle')}
            </motion.p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto relative mt-10">
          <div className="relative bg-white p-8 sm:p-12 lg:p-16 rounded-[2.5rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] min-h-[350px] flex items-center overflow-hidden">
            
            {/* Huge decorative quote icon */}
            <FaQuoteLeft className="absolute top-[-20px] left-[-10px] text-primary/5 text-[180px] -rotate-12 pointer-events-none opacity-10" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-8">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <FaStar key={i} className="text-secondary text-xl" />
                    ))}
                  </div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-8 leading-tight font-bold">
                    "{testimonials[currentIndex].text}"
                  </p>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1 tracking-wide">
                      {testimonials[currentIndex].name}
                    </h4>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                      {testimonials[currentIndex].service}
                    </span>
                  </div>
                </div>
                
                <div className="md:col-span-4 flex justify-start md:justify-end">
                   <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center relative overflow-hidden shadow-inner">
                      <FaQuoteLeft className="text-4xl text-gray-300" />
                   </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8 px-4">
            <div className="flex gap-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    currentIndex === idx ? 'w-10 bg-primary' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-primary hover:text-primary transition-all text-gray-500 shadow-md group"
                aria-label="Previous Testimonial"
              >
                <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-primary hover:text-primary transition-all text-gray-500 shadow-md group"
                aria-label="Next Testimonial"
              >
                <FaChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
