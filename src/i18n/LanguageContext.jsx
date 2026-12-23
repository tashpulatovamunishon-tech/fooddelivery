import { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES, translations } from './translations.js';

const STORAGE_KEY = 'yumma-language';
const LanguageContext = createContext(null);

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    /* storage unavailable — fall back to Uzbek */
  }
  return 'uz';
};

const groupDigits = (value) => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);
  const dictionary = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  // t('cart.items', 3) -> "3 ta mahsulot"
  const t = (key, ...args) => {
    const value = key.split('.').reduce((node, part) => node?.[part], dictionary);
    if (typeof value === 'function') return value(...args);
    return value ?? key;
  };

  // tr({ uz, ru, en }) -> value for the current language
  const tr = (value) =>
    value && typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.uz : value;

  const formatPrice = (amount) => `${groupDigits(amount)} ${dictionary.currency}`;

  const value = { lang, setLang, languages: LANGUAGES, t, tr, formatPrice, formatNumber: groupDigits };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
