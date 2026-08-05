import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, QrCode, Share2, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useScreening } from '../hooks/useScreening';
import { usePatient } from '../hooks/usePatient';
import { demoFacilities } from '../data/demoFacilities';

export default function ReferralPage() {
  const navigate = useNavigate();
  const { workflow } = useScreening();
  const { patient } = usePatient();
  const [appointment, setAppointment] = useState<any>(null);

  useEffect(() => {
    if (!patient.name || !workflow.currentCase) {
      navigate('/');
      return;
    }
    const stored = window.localStorage.getItem('aarogya-appointment');
    setAppointment(stored ? JSON.parse(stored) : null);
  }, [navigate, patient, workflow.currentCase]);

  const facility = appointment ? demoFacilities.find((item) => item.id === appointment.facilityId) : null;

  const handleShare = async () => {
    if (!appointment) return;
    const summary = `Referral ID: ${appointment.id}\nPatient: ${workflow.currentCase?.patient.name}\nFacility: ${appointment.facilityName}\nDate: ${appointment.date}\nTime: ${appointment.timeSlot}`;
    if (navigator.share) {
      await navigator.share({ title: 'Aarogya Drishti AI referral', text: summary });
    } else {
      await navigator.clipboard.writeText(summary);
      alert('Referral details copied. Share it with your health worker.');
    }
  };

  if (!workflow.currentCase || !appointment) return null;

  return (
    <Card>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 rounded-[1.75rem] border border-brand-100 bg-brand-50 p-5 text-slate-900">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Referral summary</p>
            <h2 className="mt-2 text-2xl font-semibold">Appointment confirmed</h2>
          </div>
          <CheckCircle2 className="h-10 w-10 text-brand-700" />
        </div>
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Appointment ID</p>
              <p className="mt-1 font-semibold text-slate-900">{appointment.id}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Patient</p>
              <p className="mt-1 font-semibold text-slate-900">{workflow.currentCase.patient.name}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Facility</p>
              <p className="mt-1 font-semibold text-slate-900">{appointment.facilityName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Date & time</p>
              <p className="mt-1 font-semibold text-slate-900">{appointment.date} • {appointment.timeSlot}</p>
            </div>
          </div>
          <div className="mt-6 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Screening urgency</p>
            <p>{workflow.currentCase.result.urgency}</p>
            <p className="mt-2">{workflow.currentCase.result.explanation}</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Button type="button" onClick={handleShare} className="inline-flex items-center justify-center gap-2">
            <Share2 className="h-4 w-4" /> Share referral with health worker
          </Button>
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/follow-up')}>
            Follow-up report
          </Button>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          <div className="flex items-center gap-2 text-brand-700">
            <QrCode className="h-5 w-5" />
            <p className="font-semibold">Referral card</p>
          </div>
          <p className="mt-2">Show this summary at the healthcare facility to help staff prepare for the case.</p>
        </div>
      </div>
    </Card>
  );
}
