// The only module in this app that calls fetch. Always hits a relative
// /api path — the Vite dev-server proxy (see vite.config.ts) forwards it
// to the API; nothing here knows or cares what host or port that is.
const BASE_URL = "/api";

export interface HealthStatus {
  status: string;
}

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request to ${path} failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getHealth: () => request<HealthStatus>("/health"),
};
