import { useTranslation } from 'react-i18next';

const LanguageSwitcher = ({ scrolled }) => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'gu' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-300 text-xs font-bold border ${
        scrolled
          ? 'border-gray-300 text-gray-700 hover:bg-gray-100'
          : 'border-gray-400 text-gray-800 hover:bg-gray-100 hover:border-gray-300'
      }`}
      aria-label="Toggle Language"
    >
      {i18n.language === 'en' ? 'GU' : 'EN'}
    </button>
  );
};

export default LanguageSwitcher;
