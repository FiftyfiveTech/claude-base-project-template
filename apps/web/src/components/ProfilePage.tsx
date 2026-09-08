import { useEffect, useState } from "react";
import { api, type ActingUser, type LeaveRequest } from "../api/client.js";
import { StatusBadge } from "./StatusBadge.js";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; requests: LeaveRequest[] };

// The contact-info form below is cosmetic, matching the imported design's own
// prototype behavior (docs/design/Leave Management System.dc.html's onSave
// only ever showed a toast — it never called an API either). Editing contact
// info has no PRD/SRS feature or acceptance criterion, so no backend
// endpoint is added for it; "Save" here is intentionally client-side only.
export function ProfilePage({
  user,
  onToast,
}: {
  user: ActingUser;
  onToast: (message: string, variant?: "success" | "error") => void;
}) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [phone, setPhone] = useState("+91 98200 41122");
  const [emergency, setEmergency] = useState("");

  function loadHistory() {
    setState({ status: "loading" });
    api
      .getMyRequests()
      .then((requests) => setState({ status: "ready", requests }))
      .catch(() => setState({ status: "error" }));
  }

  useEffect(loadHistory, []);

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 flex items-center gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-on-accent">
          {initials}
        </span>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{user.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {user.role === "manager" ? "HR admin" : "Employee"} · LeaveDesk
          </p>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-2xl font-semibold text-ink">Your Details</h2>
        <div className="grid grid-cols-1 gap-6 rounded-lg border border-line bg-surface p-6 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs text-muted">Name</div>
            <div className="text-sm font-medium text-ink">{user.name}</div>
          </div>
          <div>
            <div className="mb-1 text-xs text-muted">Email</div>
            <div className="text-sm font-medium text-ink">{user.email}</div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-2xl font-semibold text-ink">Contact Information</h2>
        <div className="rounded-lg border border-line bg-surface p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="profile-phone" className="text-sm font-medium text-body">
                Phone
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="profile-emergency" className="text-sm font-medium text-body">
                Emergency contact
              </label>
              <input
                id="profile-emergency"
                type="text"
                value={emergency}
                onChange={(e) => setEmergency(e.target.value)}
                className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
              />
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <button
              onClick={() => onToast("Contact information saved.")}
              className="cursor-pointer rounded-lg border-none bg-accent px-4.5 py-2.5 text-sm font-medium text-on-accent"
            >
              Save
            </button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-semibold text-ink">Leave History</h2>
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          {state.status === "loading" && <p className="p-14 text-center text-sm text-muted">Loading…</p>}
          {state.status === "error" && (
            <div className="flex flex-col items-center gap-3 p-14 text-center">
              <p className="text-sm text-error-text">Couldn't load your leave history.</p>
              <button
                onClick={loadHistory}
                className="cursor-pointer rounded-lg border border-line px-4 py-2 text-sm font-medium text-body"
              >
                Retry
              </button>
            </div>
          )}
          {state.status === "ready" && state.requests.length === 0 && (
            <p className="p-14 text-center text-sm text-muted">No past leave requests.</p>
          )}
          {state.status === "ready" &&
            state.requests.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-line-2 px-5 py-4 last:border-b-0"
              >
                <div>
                  <div className="text-sm font-medium text-ink">
                    {r.startDate} → {r.endDate}
                  </div>
                  <div className="text-xs text-muted">
                    {r.leaveTypeName} · {r.dayCount} day(s)
                  </div>
                </div>
                <StatusBadge status={r.status} />
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
