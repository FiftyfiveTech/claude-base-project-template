import { useEffect, useState } from "react";
import { api, type LeaveRequest } from "../api/client.js";
import { ConfirmModal, type ConfirmRequest } from "./ConfirmModal.js";
import { StatusBadge } from "./StatusBadge.js";

type State = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; requests: LeaveRequest[] };

// "ALL" is a UI-only sentinel — the API's scope=team already returns every
// status when no `status` param is sent (docs/api-contracts.md); AC-9 reads
// as "list the team's requests, filterable to a single status," which means
// unfiltered has to be reachable too, not just the three individual statuses.
const FILTERS = ["PENDING", "APPROVED", "REJECTED", "ALL"] as const;
type Filter = (typeof FILTERS)[number];

export function ApprovalsPage({ onToast }: { onToast: (message: string, variant?: "success" | "error") => void }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [filter, setFilter] = useState<Filter>("PENDING");
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null);

  async function load() {
    setState({ status: "loading" });
    try {
      const requests = await api.getTeamQueue(filter === "ALL" ? undefined : filter);
      setState({ status: "ready", requests });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Unknown error" });
    }
  }

  // load() intentionally isn't listed as a dependency below — it closes
  // over `filter`, which is (no eslint config exists in this repo to enforce
  // exhaustive-deps either way — docs/coding-standards.md).
  useEffect(() => {
    load();
  }, [filter]);

  async function handleConfirm(comment?: string) {
    if (!confirm) return;
    try {
      if (confirm.kind === "approve") {
        await api.approveRequest(confirm.requestId);
        onToast("Request approved.");
      } else {
        await api.rejectRequest(confirm.requestId, comment);
        onToast("Request rejected.");
      }
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Something went wrong.", "error");
    } finally {
      setConfirm(null);
      await load();
    }
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Approvals</h1>
        <div className="flex flex-col gap-2">
          <label htmlFor="approvals-filter" className="text-xs font-medium text-muted">
            Filter by status
          </label>
          <select
            id="approvals-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="h-10 min-w-[180px] rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          >
            {FILTERS.map((f) => (
              <option key={f} value={f}>
                {f[0] + f.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        {state.status === "loading" && <p className="p-6 text-sm text-muted">Loading…</p>}
        {state.status === "error" && (
          <div className="flex flex-col items-center gap-3 p-16 text-center">
            <p className="text-sm text-error-text">Couldn't load the approvals queue.</p>
            <button onClick={load} className="cursor-pointer rounded-lg border border-line px-4 py-2 text-sm font-medium text-body">
              Retry
            </button>
          </div>
        )}
        {state.status === "ready" && state.requests.length === 0 && (
          <p className="p-16 text-center text-sm text-muted">No requests match this filter.</p>
        )}
        {state.status === "ready" &&
          state.requests.map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-line-2 px-5 py-4 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-on-accent">
                  {r.employeeName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <div className="text-sm font-medium text-ink">{r.employeeName}</div>
                  <div className="text-xs text-muted">
                    {r.startDate} → {r.endDate} · {r.leaveTypeName} · {r.dayCount} day(s)
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={r.status} />
                {r.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => setConfirm({ kind: "approve", requestId: r.id, employeeName: r.employeeName })}
                      className="cursor-pointer rounded-md border-none bg-accent px-3.5 py-2 text-sm font-medium text-on-accent"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => setConfirm({ kind: "reject", requestId: r.id, employeeName: r.employeeName })}
                      className="cursor-pointer rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-medium text-error-text"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
      </div>

      <ConfirmModal confirm={confirm} onDismiss={() => setConfirm(null)} onConfirm={handleConfirm} />
    </div>
  );
}
