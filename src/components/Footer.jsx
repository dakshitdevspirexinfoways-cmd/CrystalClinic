import { useTranslation } from 'react-i18next';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary pt-20 sm:pt-24 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 mb-16 sm:mb-24">
          
          {/* Column 1: Links */}
          <div className="flex flex-col gap-4">
            <a href="#about" className="text-white font-medium text-lg hover:text-secondary transition-colors w-max">
              {t('nav.about')}
            </a>
            <a href="#services" className="text-white font-medium text-lg hover:text-secondary transition-colors w-max">
              {t('nav.services')}
            </a>
            <a href="#gallery" className="text-white font-medium text-lg hover:text-secondary transition-colors w-max">
              {t('nav.gallery')}
            </a>
            <a href="#contact" className="text-white font-medium text-lg hover:text-secondary transition-colors w-max">
              {t('nav.contact')}
            </a>
          </div>

          {/* Column 2: Newsletter */}
          <div className="flex flex-col">
            <p className="text-white text-xl sm:text-2xl font-bold leading-snug mb-8 max-w-sm">
              Subscribe to our newsletter to get seasonal skin care tips, exclusive offers & more
            </p>
            <form className="relative border-b border-white/30 pb-3 flex items-center group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS" 
                className="bg-transparent border-none outline-none text-white text-sm w-full placeholder-white/60 font-semibold uppercase tracking-widest focus:ring-0" 
                required
              />
              <button 
                type="submit" 
                className="text-secondary group-hover:translate-x-2 transition-transform duration-300 focus:outline-none"
                aria-label="Subscribe"
              >
                <FaArrowRight size={18} />
              </button>
            </form>
          </div>

          {/* Column 3: Contact & Socials */}
          <div className="flex flex-col items-start md:items-end text-left md:text-right gap-2">
            <div className="text-white/70 font-semibold mb-3 text-sm">Follow us</div>
            <a href="mailto:info@crystalclinic.com" className="text-white font-bold text-lg hover:text-secondary transition-colors">
              info@crystalclinic.com
            </a>
            <a href="tel:+919876543210" className="text-white font-bold text-lg hover:text-secondary transition-colors mb-6">
              +91 98765 43210
            </a>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-white hover:text-secondary hover:-translate-y-1 transition-all shadow-lg" aria-label="Facebook">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-white hover:text-secondary hover:-translate-y-1 transition-all shadow-lg" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-white hover:text-secondary hover:-translate-y-1 transition-all shadow-lg" aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-white hover:text-secondary hover:-translate-y-1 transition-all shadow-lg" aria-label="YouTube">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Middle Line: Credits and Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-white/70 font-medium text-sm gap-6 pb-4 sm:pb-0">
          <div>Made by <span className="text-secondary font-bold">Crystal Clinic</span></div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
        
      </div>

      {/* Massive Typography at the Bottom */}
      <div className="w-full flex justify-center items-end leading-none translate-y-[15%] sm:translate-y-[20%] select-none pointer-events-none overflow-hidden mt-8 sm:mt-0">
        <h1 className="text-[22vw] font-black uppercase tracking-tighter bg-clip-text text-transparent bg-[#ffff] opacity-90 w-full text-center">
          CRYSTAL
        </h1>
      </div>
      
    </footer>
  );
};

export default Footer;
