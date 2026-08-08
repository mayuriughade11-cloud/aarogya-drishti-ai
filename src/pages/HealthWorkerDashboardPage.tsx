import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { Search, Activity, Clock3, AlertTriangle, CheckCircle2, Users } from 'lucide-react';
import Card from '../components/common/Card';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../i18n/translations';
import type { ScreeningCase } from '../types/health';

const urgencyColors: Record<string, string> = {
  GREEN: '#16a34a',
  YELLOW: '#d97706',
  ORANGE: '#f97316',
  RED: '#dc2626',
  UNKNOWN: '#64748b',
};

export default function HealthWorkerDashboardPage() {
  const [query, setQuery] = useState('');
  const [cases] = useLocalStorage<ScreeningCase[]>('aarogya-case-list', []);
  const { language } = useLanguage();

  const filtered = useMemo(
    () => cases.filter((item) => item.patient.name.toLowerCase().includes(query.toLowerCase()) || item.patient.village.toLowerCase().includes(query.toLowerCase())),
    [cases, query],
  );

  const totals = useMemo(() => ({
    total: cases.length,
    emergency: cases.filter((item) => item.result.urgency === 'RED').length,
    urgent: cases.filter((item) => item.result.urgency === 'ORANGE').length,
    pending: cases.filter((item) => !item.appointmentId).length,
    followUp: cases.filter((item) => item.followUp && item.followUp.status !== 'Improved').length,
  }), [cases]);

  const urgencyData = Object.entries(urgencyColors).map(([key, color]) => ({ name: key, value: cases.filter((item) => item.result.urgency === key).length, color }));
  const villageData = Object.entries(cases.reduce<Record<string, number>>((acc, item) => {
    acc[item.patient.village] = (acc[item.patient.village] || 0) + 1;
    return acc;
  }, {})).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: t('dashboardTotal', language), value: totals.total, icon: Activity, color: 'bg-slate-100 text-slate-900' },
          { label: t('dashboardEmergency', language), value: totals.emergency, icon: AlertTriangle, color: 'bg-red-100 text-red-700' },
          { label: t('dashboardUrgent', language), value: totals.urgent, icon: Clock3, color: 'bg-orange-100 text-orange-700' },
          { label: t('dashboardFollowUp', language), value: totals.followUp, icon: Users, color: 'bg-emerald-100 text-emerald-700' },
        ].map((item) => (
          <Card key={item.label} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{item.value}</p>
            </div>
            <div className={`rounded-3xl px-4 py-3 ${item.color}`}>
              <item.icon className="h-6 w-6" />
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900">{t('dashboardCasesUrgency', language)}</h3>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={urgencyData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value">{urgencyData.map((entry) => (<Cell key={entry.name} fill={entry.color} />))}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-900">{t('dashboardCasesVillage', language)}</h3>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={villageData} dataKey="value" innerRadius={40} outerRadius={80} label>
                  {villageData.map((entry) => (<Cell key={entry.name} fill={entry.name.length > 0 ? '#0f766e' : '#e2e8f0'} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{t('dashboardRecent', language)}</h3>
            <p className="text-sm text-slate-600">{t('dashboardRecent', language)}</p>
          </div>
          <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
            <Search className="h-4 w-4 text-slate-500" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('dashboardSearch', language)} className="w-full bg-transparent text-sm outline-none" />
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead>
              <tr>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardPatient', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardAge', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardVillage', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardCategory', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardUrgency', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardAppointment', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardFollowLabel', language)}</th>
                <th className="border-b border-slate-200 px-4 py-3">{t('dashboardAction', language)}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-6 text-center text-slate-500">{t('dashboardNoCases', language)}</td>
                </tr>
              ) : (
                filtered.slice(0, 8).map((item) => (
                  <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-900">{item.patient.name}</td>
                    <td className="px-4 py-3">{item.patient.age}</td>
                    <td className="px-4 py-3">{item.patient.village}</td>
                    <td className="px-4 py-3">{item.result.category}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">{item.result.urgency}</span></td>
                    <td className="px-4 py-3">{item.appointmentId ? t('confirmed', language) : t('pending', language)}</td>
                    <td className="px-4 py-3">{item.followUp?.status ?? t('none', language)}</td>
                    <td className="px-4 py-3">
                      <Link to={`/health-worker/cases/${item.id}`} className="text-brand-700 hover:underline">{t('dashboardView', language)}</Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
