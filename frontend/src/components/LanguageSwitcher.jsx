import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-6 right-6 z-50 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white hover:bg-white/20 transition-all text-sm font-medium"
      title={`Switch to ${i18n.language === 'es' ? 'English' : 'Español'}`}
    >
      {i18n.language === 'es' ? '🇬🇧 EN' : '🇪🇸 ES'}
    </button>
  );
}
