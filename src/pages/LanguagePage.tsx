import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import Button from '../components/common/Button';
import type { LanguageCode } from '../types/health';

const languageOptions: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];

export default function LanguagePage() {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Select Language – Aarogya Drishti AI';
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-900">Choose your language</h2>
        <p className="mt-2 text-slate-600">Select the language for app instructions and screen labels.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {languageOptions.map((option) => (
            <button
              key={option.code}
              onClick={() => setLanguage(option.code)}
              className={`rounded-3xl border p-5 text-left transition ${language === option.code ? 'border-brand-600 bg-brand-50' : 'border-slate-200 bg-white hover:border-slate-400'}`}
            >
              <p className="text-lg font-semibold">{option.label}</p>
              {language === option.code && <p className="mt-1 text-sm text-brand-700">Selected</p>}
            </button>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={() => navigate('/mode')}>Continue</Button>
        </div>
      </div>
    </div>
  );
}
