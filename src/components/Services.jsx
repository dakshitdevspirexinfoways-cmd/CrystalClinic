import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 1,
      category: "Aesthetics",
      title: t('services.laser'),
      desc: t('services.laser_desc'),
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
      iconColor: "bg-secondary text-white",
      cardStyle: "bg-white text-gray-900 border border-gray-100"
    },
    {
      id: 2,
      category: "Dermatology",
      title: t('services.skin'),
      desc: t('services.skin_desc'),
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
      iconColor: "bg-secondary text-white",
      cardStyle: "bg-white text-gray-900 border border-gray-100"
    },
    {
      id: 3,
      category: "Treatments",
      title: t('services.hair'),
      desc: t('services.hair_desc'),
      img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
      iconColor: "bg-secondary text-white",
      cardStyle: "bg-white text-gray-900 border border-gray-100"
    },
    {
      id: 4,
      category: "Explore All",
      title: "View More\nServices",
      desc: "Explore our full care options.",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
      iconColor: "bg-white text-primary",
      cardStyle: "bg-primary text-white"
    }
  ];

  return (
    <section id="services" className="relative w-full pt-24 pb-32">
      {/* Background Split */}
      <div className="absolute top-0 left-0 w-full h-[60%] bg-gray-50 z-0" />
      <div className="absolute bottom-0 left-0 w-full h-[40%] bg-white z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <div className="w-3 h-3 rounded-full bg-primary/20 -ml-1" />
            <span className="text-primary font-bold tracking-widest uppercase text-sm ml-2">What We Offer</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight"
          >
            {t('services.title')}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto font-medium"
          >
            {t('services.subtitle')}
          </motion.p>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
              className={`flex flex-col h-[420px] rounded-[2rem] overflow-hidden relative group shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${service.cardStyle}`}
            >
              {/* Top Text Half */}
              <div className="h-[55%] p-6 sm:p-8 flex flex-col justify-start relative">
                <span className={`text-xs font-bold mb-2 uppercase tracking-wider ${service.id === 4 ? 'text-white/80' : 'text-gray-400'}`}>
                  {service.category}
                </span>
                <h3 className="text-2xl font-black mb-2 leading-tight whitespace-pre-line">
                  {service.title}
                </h3>
                <p className={`text-sm leading-relaxed font-medium ${service.id === 4 ? 'text-white/90' : 'text-gray-500'}`}>
                  {service.desc}
                </p>
              </div>

              {/* Center Floating Icon */}
              <div 
                className={`absolute left-8 top-[55%] -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-20 shadow-md border-4 ${service.id === 4 ? 'border-primary' : 'border-white'} ${service.iconColor} group-hover:scale-110 transition-transform`}
              >
                <FaArrowRight size={12} />
              </div>

              {/* Bottom Image Half */}
              <div className="h-[45%] relative overflow-hidden bg-gray-100">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              
              {/* Special Rounded Corners for the 4th CTA Card */}
              {service.id === 4 && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
