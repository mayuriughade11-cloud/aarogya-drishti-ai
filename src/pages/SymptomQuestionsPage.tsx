import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import ProgressStepper from '../components/common/ProgressStepper';
import { usePatient } from '../hooks/usePatient';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import type { SymptomAnswers } from '../types/health';

const initialAnswers: SymptomAnswers = {
  location: '',
  duration: 'Less than 1 day',
  painful: false,
  itching: false,
  spreading: false,
  swelling: false,
  fever: false,
  bleeding: false,
  pus: false,
  smell: false,
  vulnerable: false,
  diabetes: false,
};

export default function SymptomQuestionsPage() {
  const navigate = useNavigate();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const [answers, setAnswers] = useLocalStorage<SymptomAnswers>('aarogya-symptom-answers', initialAnswers);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const steps = [
    t('location', language),
    t('duration', language),
    t('symptoms', language),
    t('riskFactors', language),
  ];

  useEffect(() => {
    if (!patient.name || !patient.consent) {
      navigate('/patient-details');
    }
  }, [navigate, patient]);

  const stepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <p className="text-slate-700">{t('symptomLocationQuestion', language)}</p>
            <input
              value={answers.location}
              onChange={(event) => setAnswers({ ...answers, location: event.target.value })}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder={t('symptomLocationPlaceholder', language)}
            />
          </div>
        );
      case 1:
        return (
          <div className="grid gap-3">
            {[t('durationLessThanOneDay', language), t('duration1To3Days', language), t('durationMoreThan1Week', language), t('durationMoreThan2Weeks', language)].map((duration) => (
              <button
                key={duration}
                type="button"
                onClick={() => setAnswers({ ...answers, duration })}
                className={`rounded-3xl border px-4 py-4 text-left transition ${answers.duration === duration ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
              >
                <p className="font-semibold text-slate-900">{duration}</p>
              </button>
            ))}
          </div>
        );
      case 2:
        return (
          <div className="grid gap-3">
            {[
              { key: 'painful', label: t('symptomPainful', language) },
              { key: 'itching', label: t('symptomItching', language) },
              { key: 'spreading', label: t('symptomSpreading', language) },
              { key: 'swelling', label: t('symptomSwelling', language) },
              { key: 'fever', label: t('symptomFever', language) },
              { key: 'bleeding', label: t('symptomBleeding', language) },
              { key: 'pus', label: t('symptomPus', language) },
              { key: 'smell', label: t('symptomSmell', language) },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setAnswers({ ...answers, [item.key]: !answers[item.key as keyof SymptomAnswers] })}
                className={`rounded-3xl border px-4 py-4 text-left transition ${answers[item.key as keyof SymptomAnswers] ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
              >
                <p className="font-semibold text-slate-900">{item.label}</p>
              </button>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="grid gap-3">
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, diabetes: !answers.diabetes })}
              className={`rounded-3xl border px-4 py-4 text-left transition ${answers.diabetes ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
            >
              <p className="font-semibold text-slate-900">{t('symptomDiabetes', language)}</p>
            </button>
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, vulnerable: !answers.vulnerable })}
              className={`rounded-3xl border px-4 py-4 text-left transition ${answers.vulnerable ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
            >
              <p className="font-semibold text-slate-900">{t('symptomVulnerable', language)}</p>
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const handleNext = () => {
    setTouched(true);
    if (step === 0 && !answers.location.trim()) return;
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    navigate('/screening/processing');
  };

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('symptomQuestionsTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('symptomQuestionsDescription', language)}</p>
        </div>
        <ProgressStepper steps={steps} activeIndex={step} />
        <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
          {stepContent()}
          {step === 0 && touched && !answers.location.trim() && <p className="mt-3 text-sm text-red-700">{t('symptomLocationRequired', language)}</p>}
        </div>
        <div className="flex justify-between gap-3">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/screening/upload')}>
            {t('back', language)}
          </Button>
          <Button type="button" onClick={handleNext}>
            {step === steps.length - 1 ? t('submit', language) : t('next', language)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
