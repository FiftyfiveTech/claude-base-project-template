import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { BalanceCard } from "../components/BalanceCard.jsx";
import { LeaveRequestForm } from "../components/LeaveRequestForm.jsx";
import { LeaveRequestList } from "../components/LeaveRequestList.jsx";

export function Dashboard({ actingUser }) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading", data: null, error: null });

    Promise.all([
      api.getLeaveTypes(actingUser),
      api.getMyBalances(actingUser),
      api.getMyLeaveRequests(actingUser),
    ])
      .then(([leaveTypes, balances, requests]) => {
        if (!cancelled) setState({ status: "success", data: { leaveTypes, balances, requests }, error: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ status: "error", data: null, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [actingUser]);

  async function handleCreateRequest(payload) {
    const created = await api.createLeaveRequest(actingUser, payload);
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, requests: [created, ...prev.data.requests] },
    }));
    const balances = await api.getMyBalances(actingUser);
    setState((prev) => ({ ...prev, data: { ...prev.data, balances } }));
  }

  if (state.status === "loading") {
    return <p className="text-text-secondary">Loading your leave dashboard…</p>;
  }

  if (state.status === "error") {
    return (
      <p className="rounded-lg border border-danger/30 bg-danger/5 p-4 text-danger">
        Couldn't load your dashboard: {state.error}
      </p>
    );
  }

  const { leaveTypes, balances, requests } = state.data;

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 text-lg font-semibold">Balances</h2>
        {balances.length === 0 ? (
          <p className="text-text-secondary">No balances set up for this year yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {balances.map((b) => (
              <BalanceCard key={b.id} balance={b} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Request leave</h2>
        <LeaveRequestForm leaveTypes={leaveTypes} onSubmit={handleCreateRequest} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">My requests</h2>
        <LeaveRequestList requests={requests} />
      </section>
    </div>
  );
}
