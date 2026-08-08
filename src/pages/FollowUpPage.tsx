import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScreening } from '../hooks/useScreening';
import { usePatient } from '../hooks/usePatient';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const statusOptions = ['Improved', 'Unchanged', 'Worsened', 'Need assistance'] as const;

export default function FollowUpPage() {
  const navigate = useNavigate();
  const { workflow, updateCase } = useScreening();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const [selectedStatus, setSelectedStatus] = useState<typeof statusOptions[number]>('Improved');
  const [notes, setNotes] = useState('');
  const [caseList, setCaseList] = useLocalStorage<any[]>('aarogya-case-list', []);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!patient.name || !workflow.currentCase) {
      navigate('/');
    }
  }, [navigate, patient, workflow.currentCase]);

  const handleSave = () => {
    if (!workflow.currentCase) return;
    const followUp = {
      caseId: workflow.currentCase.id,
      visited: selectedStatus !== 'Need assistance',
      status: selectedStatus,
      notes,
      updatedAt: new Date().toISOString(),
    };
    const updated = { ...workflow.currentCase, followUp };
    updateCase(updated);
    setCaseList(caseList.map((item: any) => (item.id === updated.id ? updated : item)));
    setSaved(true);
  };

  if (!workflow.currentCase) return null;

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('followTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('followDescription', language)}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {statusOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedStatus(option)}
              className={`rounded-3xl border px-4 py-4 text-left transition ${selectedStatus === option ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}
            >
              <p className="font-semibold text-slate-900">{option}</p>
            </button>
          ))}
        </div>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">{t('additionalNotes', language)}</span>
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500" placeholder={t('notesPlaceholder', language)} />
        </label>
        {selectedStatus === 'Worsened' && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {t('worsenedWarning', language)}
          </div>
        )}
        {saved && <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{t('savedSuccess', language)}</div>}
        <div className="flex justify-between gap-3">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/screening/result')}>
            {t('back', language)}
          </Button>
          <Button type="button" onClick={handleSave}>
            {t('saveFollowUp', language)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
