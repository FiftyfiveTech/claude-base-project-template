import type { LeaveRequest } from "../api/client.js";

const STYLES: Record<LeaveRequest["status"], { label: string; classes: string; dot: string }> = {
  PENDING: { label: "Pending", classes: "text-warning bg-orange-50", dot: "bg-warning" },
  APPROVED: { label: "Approved", classes: "text-success bg-green-50", dot: "bg-success" },
  REJECTED: { label: "Rejected", classes: "text-error-text bg-error-fill", dot: "bg-error-text" },
};

export function StatusBadge({ status }: { status: LeaveRequest["status"] }) {
  const s = STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${s.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}
