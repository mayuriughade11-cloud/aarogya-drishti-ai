import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { demoFacilities } from '../data/demoFacilities';
import { useScreening } from '../hooks/useScreening';
import { usePatient } from '../hooks/usePatient';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import { createId } from '../utils/ids';

const slotOptions = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM'];

export default function AppointmentPage() {
  const navigate = useNavigate();
  const { workflow, updateCase } = useScreening();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const [selectedFacilityId, setSelectedFacilityId] = useState(demoFacilities[0].id);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(slotOptions[0]);
  const [caseList, setCaseList] = useLocalStorage<any[]>('aarogya-case-list', []);

  const facility = useMemo(() => demoFacilities.find((item) => item.id === selectedFacilityId) ?? demoFacilities[0], [selectedFacilityId]);

  useEffect(() => {
    if (!patient.name || !workflow.currentCase) {
      navigate('/');
      return;
    }
  }, [navigate, patient, workflow.currentCase]);

  const handleSubmit = () => {
    if (!date) return;
    const appointmentId = createId('appt');
    const appointment = {
      id: appointmentId,
      caseId: workflow.currentCase?.id ?? '',
      facilityId: facility.id,
      facilityName: facility.name,
      date,
      timeSlot,
      confirmedAt: new Date().toISOString(),
    };

    if (workflow.currentCase) {
      const updated = { ...workflow.currentCase, appointmentId };
      updateCase(updated);
      const nextCases = caseList.map((item: any) => (item.id === updated.id ? updated : item));
      setCaseList(nextCases);
      window.localStorage.setItem('aarogya-appointment', JSON.stringify(appointment));
    }

    navigate('/referral');
  };

  if (!workflow.currentCase) return null;

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{t('appointmentTitle', language)}</h2>
          <p className="mt-2 text-slate-600">{t('appointmentDescription', language)}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('selectFacility', language)}</span>
            <select value={selectedFacilityId} onChange={(event) => setSelectedFacilityId(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500">
              {demoFacilities.map((facility) => (
                <option key={facility.id} value={facility.id}>{facility.name} — {facility.type}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">{t('selectDate', language)}</span>
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500" />
          </label>
          <label className="block lg:col-span-2">
            <span className="text-sm font-medium text-slate-700">{t('timeSlot', language)}</span>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {slotOptions.map((slot) => (
                <button key={slot} type="button" onClick={() => setTimeSlot(slot)} className={`rounded-3xl border px-4 py-4 text-left transition ${timeSlot === slot ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-white hover:border-slate-400'}`}>
                  <p className="font-semibold text-slate-900">{slot}</p>
                </button>
              ))}
            </div>
          </label>
        </div>
        <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-2 text-brand-700">
            <MapPin className="h-5 w-5" />
            <p className="font-semibold">{t('facilityDetails', language)}</p>
          </div>
          <p className="mt-3 text-slate-700 font-semibold">{facility.name}</p>
          <p className="text-sm text-slate-600">{facility.address}</p>
          <p className="mt-3 text-sm text-slate-600">{t('phone', language)}: {facility.phone}</p>
          <p className="text-sm text-slate-600">{t('timings', language)}: {facility.timings}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button type="button" className="bg-slate-700 hover:bg-slate-800" onClick={() => navigate('/screening/result')}>
            {t('back', language)}
          </Button>
          <Button type="button" disabled={!date} onClick={handleSubmit}>
            {t('confirmAppointment', language)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
