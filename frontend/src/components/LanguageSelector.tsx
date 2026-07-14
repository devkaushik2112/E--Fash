import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector } from '../hooks/useAppSelector';
import axios from 'axios';
import { toast } from 'react-toastify';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0];

  const changeLanguage = async (langCode: string) => {
    try {
      // Change language in i18next
      await i18n.changeLanguage(langCode);
      
      // Store in localStorage for guests
      localStorage.setItem('language', langCode);
      
      // If authenticated, also update in MongoDB
      if (isAuthenticated) {
        const token = localStorage.getItem('token');
        await axios.put(
          'http://localhost:5000/api/users/language',
          { language: langCode },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }
      
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to change language:', error);
      toast.error('Failed to change language');
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg theme-transition hover:bg-opacity-10"
        style={{ color: 'var(--text-primary)' }}
        aria-label="Select language"
      >
        <span className="text-xl">{currentLanguage.flag}</span>
        <span className="hidden lg:block text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 z-20 theme-transition"
              style={{ backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-lg)' }}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`w-full flex items-center space-x-3 px-4 py-2 text-left theme-transition ${
                    currentLanguage.code === lang.code ? 'font-semibold' : ''
                  }`}
                  style={{
                    color: currentLanguage.code === lang.code ? 'var(--primary-600)' : 'var(--text-primary)',
                    backgroundColor: currentLanguage.code === lang.code ? 'var(--bg-secondary)' : 'transparent',
                  }}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span>{lang.name}</span>
                  {currentLanguage.code === lang.code && (
                    <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;

// Made with Bob
