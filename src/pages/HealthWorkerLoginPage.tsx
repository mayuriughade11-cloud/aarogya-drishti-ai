import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function HealthWorkerLoginPage() {
  const [name, setName] = useState('');
  const [facility, setFacility] = useState('Primary Health Centre');
  const navigate = useNavigate();

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Health worker login</h2>
          <p className="mt-2 text-slate-600">Enter a name to access the worker dashboard for this prototype.</p>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500" placeholder="ASHA worker name" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Facility</span>
          <select value={facility} onChange={(event) => setFacility(event.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500">
            <option>Primary Health Centre</option>
            <option>Sub-centre</option>
            <option>Community Health Centre</option>
            <option>Rural Hospital</option>
          </select>
        </label>
        <div className="flex justify-end">
          <Button type="button" disabled={!name.trim()} onClick={() => navigate('/health-worker/dashboard')}>
            Continue
          </Button>
        </div>
      </div>
    </Card>
  );
}
