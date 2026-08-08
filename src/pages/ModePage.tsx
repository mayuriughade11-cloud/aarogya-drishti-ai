import { useNavigate } from 'react-router-dom';
import { User, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import Button from '../components/common/Button';

export default function ModePage() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-900">{t('chooseRoleTitle', language)}</h2>
        <p className="mt-2 text-slate-600">{t('chooseRoleDescription', language)}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => navigate('/patient-details')}
            className="group rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-brand-400"
          >
            <div className="flex items-center gap-3 text-brand-700">
              <User className="h-6 w-6" />
              <div>
                <p className="text-lg font-semibold">{t('patientMode', language)}</p>
                <p className="mt-1 text-sm text-slate-600">{t('patientModeDescription', language)}</p>
              </div>
            </div>
          </button>
          <button
            onClick={() => navigate('/health-worker/login')}
            className="group rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-brand-400"
          >
            <div className="flex items-center gap-3 text-brand-700">
              <Users className="h-6 w-6" />
              <div>
                <p className="text-lg font-semibold">{t('workerMode', language)}</p>
                <p className="mt-1 text-sm text-slate-600">{t('workerModeDescription', language)}</p>
              </div>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
