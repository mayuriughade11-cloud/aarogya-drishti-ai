import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';

export default function HealthWorkerLoginPage() {
  const [name, setName] = useState('');
  const [facility, setFacility] = useState('Primary Health Centre');
  const navigate = useNavigate();
  const { language } = useLanguage();

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('workerLoginTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('workerLoginDescription', language)}</p>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">{t('name', language)}</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500" placeholder="ASHA worker name" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">{t('facilityLabel', language)}</span>
          <select value={facility} onChange={(event) => setFacility(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500">
            <option value="Primary Health Centre">{t('workerFacilityPrimaryHealthCentre', language)}</option>
            <option value="Sub-centre">{t('workerFacilitySubCentre', language)}</option>
            <option value="Community Health Centre">{t('workerFacilityCommunityHealthCentre', language)}</option>
            <option value="Rural Hospital">{t('workerFacilityRuralHospital', language)}</option>
          </select>
        </label>
        <div className="flex justify-end">
          <Button type="button" disabled={!name.trim()} onClick={() => navigate('/health-worker/dashboard')}>
            {t('continue', language)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
