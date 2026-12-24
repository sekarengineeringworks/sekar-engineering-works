import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '../translations/en.json';
import ta from '../translations/ta.json';

const STORAGE_KEY = 'sew_language';
const dictionaries = { en, ta };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ta') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  const value = useMemo(() => {
    const t = dictionaries[language] || en;
    const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
    return { language, setLanguage, toggleLanguage, t };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
