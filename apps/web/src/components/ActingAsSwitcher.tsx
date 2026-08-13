import { useState } from "react";

// Stub: renders and holds state, but sends nothing yet. Real auth (and the
// x-acting-user header it will drive) is wired up in a later step.
const STUB_USERS = ["Arjun Rao", "Meera Nair", "Priya Sharma"];

export function ActingAsSwitcher() {
  const [actingAs, setActingAs] = useState(STUB_USERS[0]);

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600">
      Acting as
      <select
        className="rounded border border-slate-300 bg-white px-2 py-1 text-slate-900"
        value={actingAs}
        onChange={(e) => setActingAs(e.target.value)}
      >
        {STUB_USERS.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
