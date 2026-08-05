import { ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-soft">
      <div className="flex items-center gap-4">
        <ShieldCheck className="h-8 w-8 text-brand-700" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Privacy and safety</h2>
          <p className="mt-2 text-slate-600">This prototype keeps patient information private and uses local storage to preserve workflow data on this device only.</p>
        </div>
      </div>
      <div className="mt-6 space-y-4 text-slate-600">
        <p>This app does not share images or personal data externally. Patient details remain on the local device.</p>
        <p>Images are only used to support the prototype screening engine and are not transmitted to any server.</p>
        <p>Always consult a qualified healthcare professional. This is not a confirmed medical diagnosis.</p>
      </div>
    </div>
  );
}
