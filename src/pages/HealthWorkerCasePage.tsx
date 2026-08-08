import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, CalendarDays, MapPin } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import Card from '../components/common/Card';

export default function HealthWorkerCasePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [cases] = useLocalStorage<any[]>('aarogya-case-list', []);
  const caseRecord = cases.find((item: any) => item.id === id);

  useEffect(() => {
    if (!id || !caseRecord) {
      navigate('/health-worker/dashboard');
    }
  }, [caseRecord, id, navigate]);

  if (!caseRecord) return null;

  return (
    <Card>
      <div className="space-y-6">
        <button type="button" onClick={() => navigate('/health-worker/dashboard')} className="inline-flex items-center gap-2 text-brand-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t('dashboardBack', language)}
        </button>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm text-slate-500">{t('casePatient', language)}</p>
            <h2 className="text-2xl font-semibold text-slate-900">{caseRecord.patient.name}</h2>
            <p className="text-sm text-slate-600">Village: {caseRecord.patient.village} · District: {caseRecord.patient.district}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-brand-700">
              <Info className="h-4 w-4" />
              <p className="font-semibold">{t('caseId', language)}</p>
            </div>
            <p className="mt-2 text-sm text-slate-700">{caseRecord.id}</p>
            <p className="mt-2 text-sm text-slate-500">{t('createdOn', language)} {new Date(caseRecord.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="text-lg font-semibold text-slate-900">{t('screeningSummary', language)}</h3>
            <p className="mt-3 text-slate-700">{t('category', language)}: {caseRecord.result.category}</p>
            <p className="mt-2 text-slate-700">{t('urgency', language)}: {caseRecord.result.urgency}</p>
            <p className="mt-2 text-slate-600">{caseRecord.result.explanation}</p>
            <div className="mt-4 space-y-2 text-slate-600">
              {caseRecord.result.reasons.map((reason: string) => <p key={reason}>• {reason}</p>)}
            </div>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-slate-900">{t('appointment', language)}</h3>
            {caseRecord.appointmentId ? (
              <div className="space-y-3">
                <p className="text-slate-700">{caseRecord.appointmentId}</p>
                <p className="text-slate-600">{t('facility', language)} {t('selectedForReferral', language)}</p>
              </div>
            ) : (
              <p className="text-slate-600">{t('noAppointment', language)}</p>
            )}
          </Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><CalendarDays className="h-4 w-4" /><p className="font-semibold">{t('patientDetailsCard', language)}</p></div>
            <p className="mt-3 text-slate-700">{t('age', language)}: {caseRecord.patient.age}</p>
            <p className="text-slate-700">{t('mobile', language)}: {caseRecord.patient.mobile}</p>
            <p className="text-slate-700">{t('existingCondition', language)}: {caseRecord.patient.existingConditions.join(', ') || t('none', language)}</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><MapPin className="h-4 w-4" /><p className="font-semibold">{t('location', language)}</p></div>
            <p className="mt-3 text-slate-700">{caseRecord.patient.village}, {caseRecord.patient.district}</p>
            <p className="text-slate-700">{t('pin', language)}: {caseRecord.patient.pinCode}</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><Info className="h-4 w-4" /><p className="font-semibold">{t('followUpStatus', language)}</p></div>
            {caseRecord.followUp ? (
              <>
                <p className="mt-3 text-slate-700">Status: {caseRecord.followUp.status}</p>
                <p className="text-slate-600">{t('updated', language)}: {new Date(caseRecord.followUp.updatedAt).toLocaleDateString()}</p>
              </>
            ) : (
              <p className="mt-3 text-slate-600">{t('noFollowUp', language)}</p>
            )}
          </Card>
        </div>
      </div>
    </Card>
  );
}
