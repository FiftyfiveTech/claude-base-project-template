export function BalanceCard({ balance }) {
  const remaining = balance.total_days - balance.used_days;
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <p className="text-sm text-text-secondary">{balance.leave_type_name}</p>
      <p className="mt-1 text-2xl font-semibold text-text-primary">
        {remaining}
        <span className="text-sm font-normal text-text-secondary"> / {balance.total_days} days left</span>
      </p>
    </div>
  );
}
