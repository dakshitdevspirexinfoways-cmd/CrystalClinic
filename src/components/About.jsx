import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaStar, FaArrowRight } from 'react-icons/fa';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Modern Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Main Image Container */}
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] z-20 border border-gray-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                alt="Clinic Interior and Services"
                className="w-full h-full object-cover object-center"
              />
              
              {/* Gradient overlay for bottom stats */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

              {/* Overlaid Stats inside the image */}
              <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 flex gap-4 z-20">
                <div className="flex-1 bg-white/90 p-4 rounded-2xl border border-white/50 backdrop-blur-xl shadow-lg">
                  <div className="text-2xl sm:text-3xl font-black text-primary mb-1">10+</div>
                  <div className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider font-bold">
                    {t('about.stats_experience')}
                  </div>
                </div>
                <div className="flex-1 bg-white/90 p-4 rounded-2xl border border-white/50 backdrop-blur-xl shadow-lg">
                  <div className="text-2xl sm:text-3xl font-black text-primary mb-1">5000+</div>
                  <div className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider font-bold">
                    {t('about.stats_patients')}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Element - Overlapping edge */}
            <div className="absolute -right-6 sm:-right-10 top-1/4 bg-white/90 p-4 rounded-2xl border border-gray-100 z-30 hidden md:flex items-center gap-4 backdrop-blur-xl shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white shadow-lg">
                <FaStar size={20} />
              </div>
              <div className="pr-2">
                <div className="text-gray-900 font-bold tracking-wide">Top Rated</div>
                <div className="text-xs text-gray-500 font-medium">Clinic in Rajkot</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Modern Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            {/* Split Title for visual impact */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight leading-[1.1]">
              {t('about.title').split(' ').slice(0, 1).join(' ')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {t('about.title').split(' ').slice(1).join(' ')}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed font-medium">
              {t('about.description_1')}
            </p>
            <p className="text-base sm:text-lg text-gray-500 mb-10 leading-relaxed font-medium">
              {t('about.description_2')}
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#services" 
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 transition-all text-white font-bold text-sm sm:text-base group shadow-xl hover:shadow-2xl"
              >
                Explore Services 
                <FaArrowRight className="text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
