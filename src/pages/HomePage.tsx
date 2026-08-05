import { Link } from 'react-router-dom';
import { ArrowRightCircle, ShieldCheck, Globe, Sparkles, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import Button from '../components/common/Button';

export default function HomePage() {
  const { language } = useLanguage();

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-700">{t('appName', language)}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {t('welcome', language)}
            </h1>
            <p className="max-w-2xl text-slate-600 sm:text-lg">
              AI-assisted preliminary health screening and referral support designed for rural communities.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/language">
                <Button>{t('startScreening', language)}</Button>
              </Link>
              <Link to="/health-worker/login" className="inline-flex">
                <Button className="bg-slate-800 hover:bg-slate-900">{t('healthWorkerLogin', language)}</Button>
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] bg-brand-50 p-6 text-slate-800 shadow-soft">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-brand-700">
                <Globe className="h-6 w-6" />
                <p className="font-semibold">Local-language support</p>
              </div>
              <div className="flex items-center gap-3 text-brand-700">
                <ShieldCheck className="h-6 w-6" />
                <p className="font-semibold">Privacy-conscious screening</p>
              </div>
              <div className="flex items-center gap-3 text-brand-700">
                <HeartHandshake className="h-6 w-6" />
                <p className="font-semibold">Medical consultation recommended</p>
              </div>
              <div className="flex items-center gap-3 text-brand-700">
                <Sparkles className="h-6 w-6" />
                <p className="font-semibold">Low-bandwidth prototype design</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-soft sm:grid-cols-3">
        {[
          { label: 'Capture the visible symptom', icon: ArrowRightCircle },
          { label: 'Answer simple questions', icon: ArrowRightCircle },
          { label: 'Get urgency guidance and find nearby care', icon: ArrowRightCircle },
        ].map((step) => (
          <div key={step.label} className="rounded-3xl bg-slate-50 p-5">
            <div className="flex items-center gap-3 text-brand-700">
              <step.icon className="h-5 w-5" />
              <p className="font-semibold">{step.label}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
