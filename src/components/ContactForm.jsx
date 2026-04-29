import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 lg:py-32 relative bg-white overflow-hidden text-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Massive Typography Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-24"
        >
          <h2 className="text-[15vw] sm:text-[12vw] md:text-[10rem] font-black tracking-tighter leading-none text-gray-900 uppercase ml-[-0.5vw]">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col justify-between h-full"
          >
            {/* Info Top */}
            <div className="flex flex-col gap-10 mb-12 lg:mb-0">
              <div>
                <h4 className="text-sm font-bold mb-2 text-gray-900">{t('contact.info_address')}</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  Medical District,<br />
                  Rajkot, Gujarat<br />
                  360001
                </p>
              </div>
              
              <div>
                <h4 className="text-sm font-bold mb-2 text-gray-900">Office hours</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  Monday - Saturday<br />
                  10:00 AM - 8:00 PM<br />
                  Sunday: Closed
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold mb-2 text-gray-900">{t('contact.info_phone')}</h4>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  +91 98765 43210<br />
                  info@crystalclinic.com
                </p>
              </div>
            </div>

            {/* Map Bottom */}
            <div className="w-full h-64 sm:h-80 lg:h-72 rounded-2xl overflow-hidden border border-gray-200 mt-auto shadow-lg">
              <iframe
                src="https://maps.google.com/maps?q=Rajkot&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
                className="w-full h-full object-cover transition-all duration-500 hover:contrast-110"
              ></iframe>
            </div>
          </motion.div>

          {/* Right Column: Minimalist Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <form className="flex flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* First Name */}
                <div className="relative group">
                  <label className="block text-sm font-bold mb-2 text-gray-800">First Name (required)</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-primary transition-colors placeholder-gray-400 text-sm font-medium"
                    placeholder="John"
                  />
                </div>
                {/* Last Name */}
                <div className="relative group">
                  <label className="block text-sm font-bold mb-2 text-gray-800">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-primary transition-colors placeholder-gray-400 text-sm font-medium"
                    placeholder="Doe"
                  />
                </div>
              </div>

              {/* Service Dropdown */}
              <div className="relative group">
                <label className="block text-sm font-bold mb-2 text-gray-800">{t('contact.form_service')}</label>
                <select
                  required
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer text-sm font-medium"
                >
                  <option value="" disabled selected className="text-gray-500">Select a treatment...</option>
                  <option value="laser" className="text-gray-900">Laser Hair Removal</option>
                  <option value="skin" className="text-gray-900">Skin Rejuvenation</option>
                  <option value="hair" className="text-gray-900">Hair Restoration</option>
                  <option value="consultation" className="text-gray-900">General Consultation</option>
                </select>
                {/* Custom Chevron */}
                <div className="absolute right-0 bottom-4 pointer-events-none text-gray-500">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Phone/Email */}
              <div className="relative group">
                <label className="block text-sm font-bold mb-2 text-gray-800">{t('contact.form_phone')} (required)</label>
                <input
                  type="tel"
                  required
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-primary transition-colors placeholder-gray-400 text-sm font-medium"
                  placeholder="+91 00000 00000"
                />
              </div>

              {/* Message */}
              <div className="relative group">
                <label className="block text-sm font-bold mb-2 text-gray-800">Project description / Message</label>
                <textarea
                  rows="1"
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-primary transition-colors resize-none placeholder-gray-400 text-sm font-medium overflow-hidden"
                  placeholder="How can we help you?"
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = e.target.scrollHeight + 'px';
                  }}
                ></textarea>
              </div>

              {/* Checkbox */}
              <div className="flex items-center gap-3 mt-2">
                <input 
                  type="checkbox" 
                  id="newsletter" 
                  className="w-4 h-4 rounded-full border-gray-400 bg-transparent focus:ring-0 cursor-pointer appearance-none checked:bg-primary checked:border-primary relative before:content-[''] before:absolute before:inset-0 before:rounded-full border transition-all"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 14 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 7L6 10L11 4' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                    backgroundSize: '80%',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  }}
                />
                <label htmlFor="newsletter" className="text-sm text-gray-600 font-medium cursor-pointer">
                  Sign up for news and updates
                </label>
              </div>

              {/* Submit Button */}
              <div className="mt-4">
                <button
                  type="submit"
                  className="px-10 py-4 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Submit
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
