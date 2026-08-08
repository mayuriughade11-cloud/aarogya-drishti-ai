import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';

export default function PrivacyPage() {
  const { language } = useLanguage();

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-soft">
      <div className="flex items-center gap-4">
        <ShieldCheck className="h-8 w-8 text-brand-700" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('privacyTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('privacyNotice', language)}</p>
        </div>
      </div>
      <div className="mt-6 space-y-4 text-slate-600">
        <p>{t('privacyBody1', language)}</p>
        <p>{t('privacyBody2', language)}</p>
        <p>{t('privacyBody3', language)}</p>
      </div>
    </div>
  );
}
