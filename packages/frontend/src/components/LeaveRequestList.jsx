const STATUS_STYLES = {
  pending: "bg-warning/10 text-warning",
  approved: "bg-success/10 text-success",
  rejected: "bg-danger/10 text-danger",
};

export function LeaveRequestList({ requests }) {
  if (requests.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border p-6 text-center text-text-secondary">
        No leave requests yet. Submit one using the form above.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
      {requests.map((r) => (
        <li key={r.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-medium text-text-primary">{r.leave_type_name}</p>
            <p className="text-sm text-text-secondary">
              {r.start_date} → {r.end_date} · {r.days_requested} day(s)
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${STATUS_STYLES[r.status]}`}
          >
            {r.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
