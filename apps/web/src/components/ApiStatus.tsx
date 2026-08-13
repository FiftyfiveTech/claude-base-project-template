import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const POLL_INTERVAL_MS = 3000;

type State =
  | { status: "loading" }
  | { status: "success"; apiStatus: string }
  | { status: "error"; message: string };

export function ApiStatus() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const health = await api.getHealth();
        if (!cancelled) setState({ status: "success", apiStatus: health.status });
      } catch (err) {
        if (!cancelled) {
          setState({ status: "error", message: err instanceof Error ? err.message : "Unknown error" });
        }
      }
    }

    poll();
    const interval = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (state.status === "loading") {
    return <p className="text-slate-600">Checking API status…</p>;
  }

  if (state.status === "error") {
    return (
      <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
        API is unreachable: {state.message}
      </p>
    );
  }

  return (
    <p className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-emerald-700">
      API status: {state.apiStatus}
    </p>
  );
}
