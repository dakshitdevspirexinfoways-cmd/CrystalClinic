import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.testimonials'), href: '#testimonials' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled ? 'text-gray-900' : 'text-gray-900'}`}>
          Crystal<span className="text-primary">Clinic</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${scrolled ? 'text-gray-600 hover:text-secondary' : 'text-gray-800 hover:text-secondary'}`}
            >
              {link.name}
            </a>
          ))}
          <div className="border-l border-gray-300 pl-4">
             <LanguageSwitcher scrolled={scrolled} />
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-primary hover:bg-opacity-90 text-white text-sm font-bold transition-all shadow-md hover:shadow-lg"
          >
            {t('nav.contact')}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <LanguageSwitcher scrolled={scrolled} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`${scrolled ? 'text-gray-900' : 'text-gray-900'} p-2 focus:outline-none`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white flex flex-col items-center py-6 gap-6 md:hidden border-b border-gray-200 shadow-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-semibold text-gray-800 hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="px-8 py-3 rounded-full bg-primary text-white text-base font-bold w-3/4 text-center shadow-md"
            >
              {t('nav.contact')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
