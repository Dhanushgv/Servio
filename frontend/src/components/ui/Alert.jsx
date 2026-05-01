import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const variants = {
  error: {
    bg: "bg-red-50 border-red-100",
    text: "text-red-800",
    icon: <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />,
  },
  success: {
    bg: "bg-brand-50 border-brand-100",
    text: "text-brand-800",
    icon: <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />,
  },
  info: {
    bg: "bg-blue-50 border-blue-100",
    text: "text-blue-800",
    icon: <Info className="w-4 h-4 text-blue-500 shrink-0" />,
  },
};

export function Alert({ type = "error", message, onClose }) {
  if (!message) return null;
  const v = variants[type];
  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-sm ${v.bg} ${v.text} animate-fade-in`}
      role="alert"
    >
      {v.icon}
      <span className="flex-1 leading-relaxed">{message}</span>
      {onClose && (
        <button onClick={onClose} className="shrink-0 hover:opacity-70 transition-opacity">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
