// Matches backend STATUS_CHOICES: ('pending','Pending'), ('accepted','Accepted'), ('completed','Completed')
const statusMap = {
  pending:   { bg: "bg-amber-50 text-amber-700 border border-amber-100",   label: "Pending"   },
  accepted:  { bg: "bg-brand-50 text-brand-700 border border-brand-100",   label: "Accepted"  },
  completed: { bg: "bg-blue-50 text-blue-700 border border-blue-100",      label: "Completed" },
  // extras for safety
  confirmed: { bg: "bg-brand-50 text-brand-700 border border-brand-100",   label: "Confirmed" },
  cancelled: { bg: "bg-red-50 text-red-700 border border-red-100",         label: "Cancelled" },
};

export function StatusBadge({ status }) {
  const s = statusMap[status?.toLowerCase()] || {
    bg: "bg-surface-100 text-ink-secondary border border-surface-200",
    label: status || "Unknown",
  };
  return (
    <span className={`badge ${s.bg}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-70" />
      {s.label}
    </span>
  );
}
