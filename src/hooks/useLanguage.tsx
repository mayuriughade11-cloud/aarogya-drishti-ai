import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { LanguageCode } from '../types/health';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem('aarogya-language');
    return (stored as LanguageCode | null) ?? 'en';
  });

  useMemo(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('aarogya-language', language);
    }
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
