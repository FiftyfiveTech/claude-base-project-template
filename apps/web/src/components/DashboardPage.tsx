import { useEffect, useState } from "react";
import { api, type Balance, type LeaveRequest, type LeaveType } from "../api/client.js";
import { ApplyLeaveModal } from "./ApplyLeaveModal.js";
import { StatusBadge } from "./StatusBadge.js";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; balances: Balance[]; requests: LeaveRequest[] };

// getBalancesForEmployee already returns id/name/quota for every leave type
// (it LEFT JOINs from leave_types) — no need for a separate /leave-types call.
function leaveTypesFrom(balances: Balance[]): LeaveType[] {
  return balances.map((b) => ({
    id: b.leaveTypeId,
    name: b.leaveTypeName,
    defaultDaysPerYear: b.defaultDaysPerYear,
  }));
}

function balanceLine(balances: Balance[]): string {
  return balances
    .map((b) =>
      b.remaining !== null
        ? `${b.leaveTypeName}: ${b.remaining}/${b.defaultDaysPerYear} remaining`
        : `${b.leaveTypeName}: ${b.used} days taken`,
    )
    .join(" · ");
}

export function DashboardPage({ onToast }: { onToast: (message: string, variant?: "success" | "error") => void }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [applyOpen, setApplyOpen] = useState(false);

  async function load() {
    setState({ status: "loading" });
    try {
      const [balances, requests] = await Promise.all([api.getMyBalances(), api.getMyRequests()]);
      setState({ status: "ready", balances, requests });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Unknown error" });
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">Your leave</h1>
          {state.status === "ready" && (
            <p className="mt-2 text-sm text-muted">{balanceLine(state.balances)}</p>
          )}
        </div>
        <button
          onClick={() => setApplyOpen(true)}
          className="flex h-12 cursor-pointer items-center gap-2 rounded-lg border-none bg-accent px-5.5 text-sm font-medium text-on-accent"
        >
          + Apply for Leave
        </button>
      </div>

      <h2 className="mb-3 text-lg font-semibold text-ink">Requests</h2>
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        {state.status === "loading" && <p className="p-6 text-sm text-muted">Loading…</p>}
        {state.status === "error" && (
          <div className="flex flex-col items-center gap-3 p-16 text-center">
            <p className="text-sm text-error-text">Couldn't load your requests.</p>
            <button onClick={load} className="cursor-pointer rounded-lg border border-line px-4 py-2 text-sm font-medium text-body">
              Retry
            </button>
          </div>
        )}
        {state.status === "ready" && state.requests.length === 0 && (
          <p className="p-16 text-center text-sm text-muted">No leave requests yet.</p>
        )}
        {state.status === "ready" &&
          state.requests.map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-line-2 px-5 py-4 last:border-b-0"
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

      {applyOpen && state.status === "ready" && (
        <ApplyLeaveModal
          leaveTypes={leaveTypesFrom(state.balances)}
          onClose={() => setApplyOpen(false)}
          onSubmit={async (input) => {
            await api.submitLeaveRequest(input);
            setApplyOpen(false);
            onToast("Request submitted.");
            await load();
          }}
        />
      )}
    </div>
  );
}
