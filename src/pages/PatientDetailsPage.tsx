import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useLanguage } from '../hooks/useLanguage';
import { usePatient } from '../hooks/usePatient';
import { geocodeByPincode } from '../services/geocodeService';
import { t } from '../i18n/translations';

const genders = ['Male', 'Female', 'Other'] as const;
const conditionOptions = ['Diabetes', 'Hypertension', 'Asthma', 'None'];

const getGenderLabel = (value: string, language: string) => {
  switch (value) {
    case 'Female':
      return t('female', language as any);
    case 'Other':
      return t('other', language as any);
    default:
      return t('male', language as any);
  }
};

const getConditionLabel = (value: string, language: string) => {
  switch (value) {
    case 'Hypertension':
      return t('conditionHypertension', language as any);
    case 'Asthma':
      return t('conditionAsthma', language as any);
    case 'None':
      return t('conditionNone', language as any);
    default:
      return t('conditionDiabetes', language as any);
  }
};

export default function PatientDetailsPage() {
  const { patient, setPatient } = usePatient();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { language } = useLanguage();

  const existingConditions = useMemo(() => patient.existingConditions || [], [patient.existingConditions]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    (async () => {
      if (!patient.name.trim() || patient.age <= 0 || !patient.mobile.trim() || !patient.village.trim() || !patient.district.trim() || !patient.pinCode.trim() || !patient.consent) {
        setError('Please complete all required fields and provide consent.');
        return;
      }
      if (!/^[0-9]{10}$/.test(patient.mobile)) {
        setError('Please enter a valid 10-digit mobile number.');
        return;
      }
      if (!/^[0-9]{6}$/.test(patient.pinCode)) {
        setError('Please enter a valid 6-digit PIN code.');
        return;
      }

      setError('Validating location…');
      const geo = await geocodeByPincode(patient.pinCode, patient.village, patient.district);
      if (!geo) {
        setError('Could not verify PIN code / area. Please check and try again.');
        return;
      }

      // If geocoded result doesn't match provided village/district, block and ask user to verify
      if (!geo.matched) {
        setPatient({ ...patient, coordinates: [geo.lat, geo.lng] });
        setError(`The PIN code resolves to "${geo.displayName}" which does not match the entered village/district. Please verify and correct the address.`);
        return;
      }

      // matched — store coordinates and continue
      setPatient({ ...patient, coordinates: [geo.lat, geo.lng] });
      setError('');
      navigate('/screening/upload');
    })();
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('patientDetailsTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('patientDetailsDescription', language)}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('name', language)}</span>
            <input
              value={patient.name}
              onChange={(event) => setPatient({ ...patient, name: event.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="Ram Singh"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('age', language)}</span>
            <input
              type="number"
              value={patient.age || ''}
              onChange={(event) => setPatient({ ...patient, age: Number(event.target.value) })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="35"
              min={0}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('gender', language)}</span>
            <select
              value={patient.gender}
              onChange={(event) => setPatient({ ...patient, gender: event.target.value as typeof patient.gender })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
            >
              {genders.map((option) => (
                <option key={option} value={option}>
                  {getGenderLabel(option, language)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('mobile', language)}</span>
            <input
              value={patient.mobile}
              onChange={(event) => setPatient({ ...patient, mobile: event.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="9876543210"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('village', language)}</span>
            <input
              value={patient.village}
              onChange={(event) => setPatient({ ...patient, village: event.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="Bhagwanpur"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('district', language)}</span>
            <input
              value={patient.district}
              onChange={(event) => setPatient({ ...patient, district: event.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="Bastar"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('pinCode', language)}</span>
            <input
              value={patient.pinCode}
              onChange={(event) => setPatient({ ...patient, pinCode: event.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
              placeholder="494001"
            />
          </label>
          <div className="block">
            <span className="text-sm font-medium text-slate-700">{t('existingCondition', language)}</span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {conditionOptions.map((condition) => (
                <label key={condition} className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={existingConditions.includes(condition)}
                    onChange={(event) => {
                      const next = event.target.checked
                        ? [...existingConditions, condition]
                        : existingConditions.filter((item) => item !== condition);
                      setPatient({ ...patient, existingConditions: next });
                    }}
                  />
                  <span className="text-sm text-slate-700">{getConditionLabel(condition, language)}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <label className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <input
            type="checkbox"
            checked={patient.consent}
            onChange={(event) => setPatient({ ...patient, consent: event.target.checked })}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-brand-700 focus:ring-brand-500"
          />
          <span className="text-sm text-slate-700">{t('consentText', language)}</span>
        </label>
        {error && <p className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <div className="flex justify-between gap-3">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => window.history.back()}>
            {t('back', language)}
          </Button>
          <Button type="submit">{t('continue', language)}</Button>
        </div>
      </form>
    </Card>
  );
}
