import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaPlay, FaStar } from 'react-icons/fa';

const slides = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
];

const Hero = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slider logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="relative w-full min-h-[100dvh] flex flex-col overflow-hidden pt-20 sm:pt-24 bg-white">
      
      {/* Background Image Slider with Light Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
            alt="Clinic Background"
          />
        </AnimatePresence>
        {/* Gradients to ensure text readability on light theme */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-transparent to-white/10 z-10" />
      </div>

      {/* Main Content Area - Uses flex-1 to push bottom elements down, preventing overlap */}
      <div className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col justify-center py-10 sm:py-16 w-full">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight mb-4 sm:mb-6 text-gray-900 leading-[1.1] sm:leading-[1.05]"
          >
            <span className="block text-primary">Radiate Confidence</span>
            <span className="block text-gray-900">with Flawless Skin</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 max-w-lg leading-relaxed font-medium"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-3 sm:gap-4 px-2 py-2 pr-5 sm:pr-6 rounded-full bg-white hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl border border-gray-100 group w-max"
            >
              <span className="pl-4 sm:pl-5 text-gray-900 font-bold text-sm sm:text-base whitespace-nowrap tracking-wide">
                {t('hero.cta_book')}
              </span>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0 shadow-md">
                <FaArrowRight size={14} />
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Elements Wrapper (Flexbox prevents overlap) */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col md:flex-row justify-between items-end gap-6 sm:gap-8 pb-6 sm:pb-8">
        
        {/* Floating Card - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="w-full max-w-[280px] bg-white/90 p-3 rounded-2xl hidden md:block border border-gray-200 backdrop-blur-xl shadow-2xl"
        >
          <div className="relative w-full h-28 rounded-xl overflow-hidden mb-3 group cursor-pointer shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
              alt="Treatment Video Thumbnail"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-primary pl-1 shadow-lg">
                <FaPlay size={14} />
              </div>
            </div>
          </div>
          <p className="text-gray-800 text-sm font-bold leading-snug mb-3 pr-2">
            Restore natural healthy glowing skin with our advanced treatments.
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <FaStar className="text-secondary" size={14} />
              <span className="font-bold text-gray-900">4.9</span>
              <span>[Rating]</span>
            </div>
            <a href="#services" className="text-primary hover:text-secondary transition-colors font-bold text-lg leading-none">
              ↗
            </a>
          </div>
        </motion.div>

        {/* Floating Tags - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-wrap justify-start md:justify-end gap-2 max-w-[400px] w-full md:w-auto"
        >
          {['Laser Hair Removal', 'Skin Rejuvenation', 'Hair Restoration', 'Hydrafacial'].map((tag, idx) => (
            <span 
              key={idx}
              className="bg-white/90 px-4 py-2.5 rounded-full text-gray-800 text-xs sm:text-sm font-bold hover:bg-white hover:text-primary cursor-pointer transition-colors border border-gray-200 backdrop-blur-md shadow-md hover:shadow-lg"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom Footer Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        className="w-full z-30 px-4 sm:px-6 lg:px-8 py-4 border-t border-gray-200 flex flex-row justify-between items-center text-xs sm:text-sm text-gray-500 bg-white/80 backdrop-blur-md"
      >
        <div className="hidden md:block font-bold text-gray-800 w-1/3">Your Beauty Our Science</div>
        
        <div className="flex justify-center items-center gap-4 w-full md:w-1/3">
          <button 
            onClick={prevSlide}
            className="hover:text-primary transition-colors font-bold uppercase tracking-wider"
          >
            Preview
          </button>
          <span className="font-black text-primary tracking-widest text-sm">
            0{currentSlide + 1} / 04
          </span>
          <button 
            onClick={nextSlide}
            className="hover:text-primary transition-colors font-bold uppercase tracking-wider"
          >
            Next
          </button>
        </div>

        <div className="hidden md:flex justify-end font-bold text-gray-800 hover:text-primary cursor-pointer transition-colors w-1/3">
          Scroll for More
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
