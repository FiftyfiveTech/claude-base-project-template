// Dev-only stand-in for a login screen: picks who requests are "sent as"
// via the x-acting-user header. Remove once real auth lands.
const SEEDED_USERS = [
  { email: "arjun@leavedesk.dev", label: "Arjun Rao (employee)" },
  { email: "meera@leavedesk.dev", label: "Meera Nair (employee)" },
  { email: "priya@leavedesk.dev", label: "Priya Sharma (manager)" },
];

export function UserSwitcher({ actingUser, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-text-secondary">
      Acting as
      <select
        className="rounded border border-border bg-surface px-2 py-1 text-text-primary"
        value={actingUser}
        onChange={(e) => onChange(e.target.value)}
      >
        {SEEDED_USERS.map((u) => (
          <option key={u.email} value={u.email}>
            {u.label}
          </option>
        ))}
      </select>
    </label>
  );
}
