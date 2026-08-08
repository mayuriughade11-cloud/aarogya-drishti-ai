import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, RefreshCcw, AlertTriangle } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { analyzeImage } from '../services/aiVisionService';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePatient } from '../hooks/usePatient';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';

const defaultQuality = { valid: false, message: 'Please upload an image to continue.', fileName: undefined };

export default function UploadImagePage() {
  const navigate = useNavigate();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const [imageDataUrl, setImageDataUrl] = useLocalStorage<string | null>('aarogya-selected-image', null);
  const [imageQuality, setImageQuality] = useLocalStorage<{ valid: boolean; message: string; fileName?: string }>('aarogya-image-quality', defaultQuality);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!patient.name || !patient.consent) {
      navigate('/patient-details');
    }
  }, [navigate, patient]);

  const handleFile = async (file: File) => {
    setPending(true);
    const analysis = await analyzeImage(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setImageQuality({ ...analysis, fileName: file.name });
        setError('');
      }
      setPending(false);
    };
    reader.readAsDataURL(file);
  };

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = event.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const summary = useMemo(() => ({ ...imageQuality }), [imageQuality]);

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('uploadTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('uploadDescription', language)}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-4">
            <label className="group relative block rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-brand-400">
              <input type="file" accept="image/*" className="sr-only" onChange={handleInput} />
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-100 text-brand-700">
                <Camera className="h-8 w-8" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-900">{t('uploadInputLabel', language)}</p>
              <p className="mt-2 text-sm text-slate-500">JPEG, PNG, WEBP, or GIF files, up to 10 MB.</p>
            </label>
            <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">{t('uploadTips', language)}</p>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li>{t('uploadTipLighting', language)}</li>
                <li>{t('uploadTipSteady', language)}</li>
                <li>{t('uploadTipFocus', language)}</li>
                <li>{t('uploadTipFace', language)}</li>
              </ul>
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4">
            {imageDataUrl ? (
              <div className="space-y-4">
                <img src={imageDataUrl} alt="symptom preview" className="mx-auto max-h-72 w-full rounded-3xl object-cover" />
                <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm">
                  <p className="font-semibold text-slate-900">{t('imageReview', language)}</p>
                  <p className={`mt-2 ${summary.valid ? 'text-emerald-700' : 'text-orange-600'}`}>{summary.message}</p>
                  {summary.fileName && <p className="mt-2 text-slate-500">{summary.fileName}</p>}
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => { setImageDataUrl(null); setImageQuality(defaultQuality); }} className="inline-flex flex-1 items-center justify-center rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100">
                    <RefreshCcw className="mr-2 h-4 w-4" /> {t('retake', language)}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
                <div>
                  <p className="font-semibold text-slate-900">{t('noPhotoSelected', language)}</p>
                  <p className="mt-2 text-sm">{t('chooseImage', language)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        {error && (
          <div className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertTriangle className="inline-block h-4 w-4 align-middle" /> {error}
          </div>
        )}
        <div className="flex justify-between gap-3">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/patient-details')}>
            Back
          </Button>
          <Button type="button" onClick={() => navigate('/screening/questions')} disabled={!imageDataUrl || !imageQuality.valid || pending}>
            {pending ? 'Checking...' : t('continue', language)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
