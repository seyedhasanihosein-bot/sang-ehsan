import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import ar from '../../locales/ar.json';
import en from '../../locales/en.json';
import fa from '../../locales/fa.json';

const LANGUAGE_STORAGE_KEY = 'stone-store-language';

const languages = {
  fa: {
    code: 'fa',
    direction: 'rtl',
    label: 'فارسی',
    locale: 'fa-IR',
  },
  en: {
    code: 'en',
    direction: 'ltr',
    label: 'English',
    locale: 'en-US',
  },
  ar: {
    code: 'ar',
    direction: 'rtl',
    label: 'العربية',
    locale: 'ar-SA',
  },
};

const translations = { fa, en, ar };
const LanguageContext = createContext(null);

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'fa';
  }

  let savedLanguage;
  try { savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { savedLanguage = null; }
  return languages[savedLanguage] ? savedLanguage : 'fa';
}

function getNestedValue(object, path) {
  return path.split('.').reduce(
    (currentValue, key) => currentValue?.[key],
    object,
  );
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    const languageConfig = languages[language];
    document.documentElement.lang = languageConfig.code;
    document.documentElement.dir = languageConfig.direction;
    document.body.dir = languageConfig.direction;
    document.body.lang = languageConfig.code;
    try { window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch {}
  }, [language]);

  const setLanguage = useCallback((nextLanguage) => {
    if (languages[nextLanguage]) {
      setLanguageState(nextLanguage);
    }
  }, []);

  const translate = useCallback(
    (key, fallback = key) => {
      const value = getNestedValue(translations[language], key);
      return value ?? fallback;
    },
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      direction: languages[language].direction,
      languageOptions: Object.values(languages),
      setLanguage,
      t: translate,
    }),
    [language, setLanguage, translate],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider.');
  }

  return context;
}
