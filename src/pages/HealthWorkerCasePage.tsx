import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, CalendarDays, MapPin } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Card from '../components/common/Card';

export default function HealthWorkerCasePage() {
  const { id } = useParams();
  const navigate = useNavigate();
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
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </button>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm text-slate-500">Patient case</p>
            <h2 className="text-2xl font-semibold text-slate-900">{caseRecord.patient.name}</h2>
            <p className="text-sm text-slate-600">Village: {caseRecord.patient.village} · District: {caseRecord.patient.district}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-brand-700">
              <Info className="h-4 w-4" />
              <p className="font-semibold">Case ID</p>
            </div>
            <p className="mt-2 text-sm text-slate-700">{caseRecord.id}</p>
            <p className="mt-2 text-sm text-slate-500">Created on {new Date(caseRecord.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="text-lg font-semibold text-slate-900">Screening summary</h3>
            <p className="mt-3 text-slate-700">Category: {caseRecord.result.category}</p>
            <p className="mt-2 text-slate-700">Urgency: {caseRecord.result.urgency}</p>
            <p className="mt-2 text-slate-600">{caseRecord.result.explanation}</p>
            <div className="mt-4 space-y-2 text-slate-600">
              {caseRecord.result.reasons.map((reason: string) => <p key={reason}>• {reason}</p>)}
            </div>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-slate-900">Appointment</h3>
            {caseRecord.appointmentId ? (
              <div className="space-y-3">
                <p className="text-slate-700">{caseRecord.appointmentId}</p>
                <p className="text-slate-600">Facility selected for referral.</p>
              </div>
            ) : (
              <p className="text-slate-600">No appointment has been confirmed yet.</p>
            )}
          </Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><CalendarDays className="h-4 w-4" /><p className="font-semibold">Patient details</p></div>
            <p className="mt-3 text-slate-700">Age: {caseRecord.patient.age}</p>
            <p className="text-slate-700">Mobile: {caseRecord.patient.mobile}</p>
            <p className="text-slate-700">Existing: {caseRecord.patient.existingConditions.join(', ') || 'None'}</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><MapPin className="h-4 w-4" /><p className="font-semibold">Location</p></div>
            <p className="mt-3 text-slate-700">{caseRecord.patient.village}, {caseRecord.patient.district}</p>
            <p className="text-slate-700">PIN: {caseRecord.patient.pinCode}</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-brand-700"><Info className="h-4 w-4" /><p className="font-semibold">Follow-up</p></div>
            {caseRecord.followUp ? (
              <>
                <p className="mt-3 text-slate-700">Status: {caseRecord.followUp.status}</p>
                <p className="text-slate-600">Updated: {new Date(caseRecord.followUp.updatedAt).toLocaleDateString()}</p>
              </>
            ) : (
              <p className="mt-3 text-slate-600">No follow-up recorded yet.</p>
            )}
          </Card>
        </div>
      </div>
    </Card>
  );
}
