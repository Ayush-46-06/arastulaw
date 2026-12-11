import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const STYLES = {
  success: {
    box: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    Icon: CheckCircle2,
  },
  error: {
    box: 'bg-red-50 border-red-200 text-red-900',
    Icon: AlertCircle,
  },
  info: {
    box: 'bg-slate-50 border-slate-200 text-[#1B2B48]',
    Icon: Info,
  },
};

export default function AlertBanner({ type = 'info', message, className = '' }) {
  if (!message) return null;
  const config = STYLES[type] || STYLES.info;
  const { Icon } = config;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${config.box} ${className}`}
    >
      <Icon className="h-4 w-4 mt-0.5 shrink-0" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
