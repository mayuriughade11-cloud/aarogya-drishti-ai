export default function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft ${className}`}>{children}</div>;
}
