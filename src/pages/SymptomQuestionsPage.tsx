import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import ProgressStepper from '../components/common/ProgressStepper';
import { usePatient } from '../hooks/usePatient';
import type { SymptomAnswers } from '../types/health';

const steps = [
  'Location',
  'Duration',
  'Symptoms',
  'Risk factors',
];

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
  const [answers, setAnswers] = useLocalStorage<SymptomAnswers>('aarogya-symptom-answers', initialAnswers);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);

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
            <p className="text-slate-700">Where is the symptom located?</p>
            <input
              value={answers.location}
              onChange={(event) => setAnswers({ ...answers, location: event.target.value })}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="Arm, leg, face, chest"
            />
          </div>
        );
      case 1:
        return (
          <div className="grid gap-3">
            {['Less than 1 day', '1–3 days', 'More than 1 week', 'More than 2 weeks'].map((duration) => (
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
              { key: 'painful', label: 'Is it painful?' },
              { key: 'itching', label: 'Is it itching?' },
              { key: 'spreading', label: 'Is it spreading?' },
              { key: 'swelling', label: 'Is there swelling?' },
              { key: 'fever', label: 'Is there fever?' },
              { key: 'bleeding', label: 'Is there bleeding?' },
              { key: 'pus', label: 'Is there pus or discharge?' },
              { key: 'smell', label: 'Is there a bad smell?' },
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
              <p className="font-semibold text-slate-900">Does the patient have diabetes?</p>
            </button>
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, vulnerable: !answers.vulnerable })}
              className={`rounded-3xl border px-4 py-4 text-left transition ${answers.vulnerable ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
            >
              <p className="font-semibold text-slate-900">Is the patient a child, pregnant woman, elderly person, or immunocompromised?</p>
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
          <h2 className="text-2xl font-semibold text-slate-900">Symptom questions</h2>
          <p className="mt-2 text-slate-600">Answer the questions step by step to help the screening engine.</p>
        </div>
        <ProgressStepper steps={steps} activeIndex={step} />
        <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
          {stepContent()}
          {step === 0 && touched && !answers.location.trim() && <p className="mt-3 text-sm text-red-700">Please enter the symptom location.</p>}
        </div>
        <div className="flex justify-between gap-3">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/screening/upload')}>
            Back
          </Button>
          <Button type="button" onClick={handleNext}>
            {step === steps.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
