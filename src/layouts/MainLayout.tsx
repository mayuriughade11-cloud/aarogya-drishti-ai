import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShieldCheck, MapPin, BriefcaseMedical, MessageCircle, Volume2 } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';

const navItems = [
  { to: '/', labelKey: 'home', icon: Home },
  { to: '/facilities', labelKey: 'facilitiesNav', icon: MapPin },
  { to: '/follow-up', labelKey: 'followUp', icon: MessageCircle },
  { to: '/health-worker/dashboard', labelKey: 'dashboardNav', icon: BriefcaseMedical },
  { to: '/privacy', labelKey: 'privacyNav', icon: ShieldCheck },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { language } = useLanguage();

  return (
    <div className="min-h-screen text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">{t('appName', language)}</p>
            <p className="mt-1 text-base text-slate-600">{t('tagline', language)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                const text = `${t('appName', language)}. ${t('tagline', language)}. ${t('chooseLanguage', language)}`;
                if ('speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
                }
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50"
            >
              <Volume2 className="h-4 w-4" /> {t('voice', language)}
            </button>
            <Link to="/language" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50">
              {language.toUpperCase()}
            </Link>
          </div>
        </div>
      </header>
      <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {children}
      </motion.main>
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-lg sm:hidden">
        <div className="mx-auto flex max-w-6xl justify-between px-4 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link key={item.to} to={item.to} className={`flex flex-col items-center text-xs ${active ? 'text-brand-700' : 'text-slate-500'}`}>
                <Icon className="h-5 w-5" />
                <span>{t(item.labelKey, language)}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
