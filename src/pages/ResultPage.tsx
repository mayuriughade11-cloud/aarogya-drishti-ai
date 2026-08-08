import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, ClipboardCheck, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useScreening } from '../hooks/useScreening';
import { usePatient } from '../hooks/usePatient';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import type { LanguageCode } from '../types/health';

const getUrgencyStyles = (language: LanguageCode) => ({
  GREEN: { label: t('routineConsultation', language), color: 'bg-emerald-100 text-emerald-700', description: 'Routine medical consultation recommended.' },
  YELLOW: { label: t('consultation24to48', language), color: 'bg-amber-100 text-amber-700', description: 'Medical consultation within 24–48 hours recommended.' },
  ORANGE: { label: t('sameDayVisit', language), color: 'bg-orange-100 text-orange-700', description: 'Visit a healthcare facility today.' },
  RED: { label: t('emergencyAttention', language), color: 'bg-red-100 text-red-700', description: 'Seek emergency care immediately.' },
  UNKNOWN: { label: t('unableToAssess', language), color: 'bg-slate-100 text-slate-700', description: 'Unable to determine from the current information.' },
});

export default function ResultPage() {
  const navigate = useNavigate();
  const { workflow } = useScreening();
  const { patient } = usePatient();
  const { language } = useLanguage();

  useEffect(() => {
    if (!patient.name || !workflow.currentCase) {
      navigate('/');
    }
  }, [navigate, patient, workflow.currentCase]);

  const screeningCase = workflow.currentCase;
  if (!screeningCase) {
    return null;
  }

  const style = getUrgencyStyles(language)[screeningCase.result.urgency] ?? getUrgencyStyles(language).UNKNOWN;

  return (
    <Card>
      <div className="space-y-6">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">{t('resultTitle', language)}</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">{screeningCase.result.category}</h2>
          <p className="mt-2 text-slate-600">{t('certainty', language)}: {screeningCase.result.certainty}</p>
          <div className={`mt-4 inline-flex rounded-3xl px-4 py-2 text-sm font-semibold ${style.color}`}>{style.label}</div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">{t('explanation', language)}</p>
            <p className="mt-2 text-slate-600">{screeningCase.result.explanation}</p>
            <ul className="mt-4 space-y-2 text-slate-600">
              {screeningCase.result.reasons.map((reason) => (
                <li key={reason} className="flex gap-2"><AlertCircle className="h-4 w-4 text-brand-600" />{reason}</li>
              ))}
            </ul>
            {screeningCase.result.possibleConditions && screeningCase.result.possibleConditions.length > 0 && (
              <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{t('possibleConditions', language)}</p>
                <ul className="mt-2 space-y-1">
                  {screeningCase.result.possibleConditions.map((pc) => (
                    <li key={pc} className="text-slate-700">{pc}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-slate-500">These are illustrative possibilities from the prototype screening engine and not a confirmed diagnosis. Please consult a qualified healthcare professional.</p>
              </div>
            )}
          </div>
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">{t('nextAction', language)}</p>
            <p className="mt-2 text-slate-600">{screeningCase.result.nextAction}</p>
            <div className="mt-4">
              <p className="font-semibold text-slate-900">{t('warningSigns', language)}</p>
              <ul className="mt-2 space-y-2 text-slate-600">
                {screeningCase.result.warningSigns.map((warning) => (
                  <li key={warning} className="rounded-2xl bg-slate-50 px-3 py-2">{warning}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Button type="button" onClick={() => navigate('/facilities')} className="sm:col-span-1">
            <MapPin className="mr-2 h-4 w-4" /> {t('findFacility', language)}
          </Button>
          <Button type="button" onClick={() => navigate('/appointment')} className="sm:col-span-1 bg-slate-700 hover:bg-slate-800">
            <ClipboardCheck className="mr-2 h-4 w-4" /> {t('bookAppointment', language)}
          </Button>
          <Button type="button" className="sm:col-span-1 bg-slate-200 text-slate-900 hover:bg-slate-300" onClick={() => navigate('/follow-up')}>
            {t('followUp', language)}
          </Button>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">{t('important', language)}</p>
          <p className="mt-2">This is an AI-assisted preliminary screening and not a confirmed medical diagnosis. Please consult a qualified healthcare professional.</p>
        </div>
      </div>
    </Card>
  );
}
