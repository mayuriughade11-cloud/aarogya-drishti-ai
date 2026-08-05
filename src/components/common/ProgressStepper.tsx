import { motion } from 'framer-motion';

interface ProgressStepperProps {
  steps: string[];
  activeIndex: number;
}

export default function ProgressStepper({ steps, activeIndex }: ProgressStepperProps) {
  return (
    <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
      {steps.map((label, index) => (
        <motion.div key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="flex items-center gap-3">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${index === activeIndex ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white text-slate-500'}`}>
            {index + 1}
          </span>
          <span className={index === activeIndex ? 'text-slate-900 font-semibold' : 'text-slate-500'}>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
