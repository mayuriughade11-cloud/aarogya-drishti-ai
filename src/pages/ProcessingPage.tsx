import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePatient } from '../hooks/usePatient';
import { useScreening } from '../hooks/useScreening';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import { runPrototypeScreening } from '../services/screeningService';
import type { ScreeningCase, SymptomAnswers } from '../types/health';

export default function ProcessingPage() {
  const navigate = useNavigate();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const { startCase } = useScreening();
  const [caseList, setCaseList] = useLocalStorage<ScreeningCase[]>('aarogya-case-list', []);
  const [imageData, setImageData] = useLocalStorage<string | null>('aarogya-selected-image', null);
  const [imageQuality] = useLocalStorage<{ valid: boolean; message: string; fileName?: string }>('aarogya-image-quality', { valid: false, message: 'No image selected' });
  const [symptoms] = useLocalStorage<SymptomAnswers>('aarogya-symptom-answers', {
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
  });
  const [screeningCase, setScreeningCase] = useState<ScreeningCase | null>(null);

  useEffect(() => {
    if (!patient.name || !imageData) {
      navigate('/screening/upload');
      return;
    }
    const timer = setTimeout(() => {
      const result = runPrototypeScreening(symptoms, patient.age, imageQuality.valid, language);
      const created = startCase(patient, imageData, imageQuality, symptoms, result);
      setCaseList([...caseList, created]);
      setScreeningCase(created);
      navigate('/screening/result');
    }, 1200);
    return () => clearTimeout(timer);
  }, [imageData, imageQuality, navigate, patient, caseList, startCase, setCaseList, symptoms]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-soft text-center">
      <Loader2 className="mb-6 h-14 w-14 animate-spin text-brand-700" />
      <h2 className="text-2xl font-semibold text-slate-900">{t('processingTitle', language)}</h2>
      <p className="mt-2 text-slate-600">{t('processingDescription', language)}</p>
    </div>
  );
}
