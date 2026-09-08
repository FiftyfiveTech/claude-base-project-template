// The only module in this app that calls fetch. Always hits a relative
// /api path — the Vite dev-server proxy (see vite.config.ts) forwards it
// to the API; nothing here knows or cares what host or port that is.
const BASE_URL = "/api";
const STORAGE_KEY = "leavedesk.actingUser";

export interface HealthStatus {
  status: string;
}

export interface ActingUser {
  id: number;
  name: string;
  email: string;
  role: "employee" | "manager";
}

export interface LeaveType {
  id: number;
  name: string;
  defaultDaysPerYear: number | null;
}

export interface Balance {
  leaveTypeId: number;
  leaveTypeName: string;
  defaultDaysPerYear: number | null;
  used: number;
  remaining: number | null;
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  employeeName: string;
  leaveTypeId: number;
  leaveTypeName: string;
  startDate: string;
  endDate: string;
  dayCount: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  managerComment: string | null;
  createdAt: string;
  decidedAt: string | null;
}

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

// The acting user's identity is a client-side-only convenience (there is no
// real session) — see docs/design.md / docs/architecture.md "Authentication".
export function getStoredActingUser(): ActingUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ActingUser) : null;
  } catch {
    return null;
  }
}

function storeActingUser(user: ActingUser | null) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private browsing / quota exceeded — nothing more to do than skip persisting.
  }
}

// App.tsx subscribes so its `user` state clears in step with localStorage —
// without this, clearing localStorage alone would leave the app still
// rendering the authenticated shell (and still failing every request) with
// no way back to the login screen short of a manual refresh.
let unauthorizedListener: (() => void) | null = null;

function onUnauthorized(listener: () => void) {
  unauthorizedListener = listener;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const actingUser = getStoredActingUser();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (actingUser) headers["x-acting-user"] = String(actingUser.id);

  const res = await fetch(`${BASE_URL}${path}`, { ...init, headers });

  if (res.status === 401) {
    // The stored identity is gone/invalid server-side; drop it so the app
    // falls back to the login screen instead of retrying forever.
    storeActingUser(null);
    unauthorizedListener?.();
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const error = body?.error as { code?: string; message?: string } | undefined;
    throw new ApiError(
      res.status,
      error?.code ?? "UNKNOWN",
      error?.message ?? `Request to ${path} failed with status ${res.status}`,
    );
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export interface SubmitLeaveRequestInput {
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  reason: string;
}

export const api = {
  getHealth: () => request<HealthStatus>("/health"),

  login: async (email: string, password: string) => {
    const user = await request<ActingUser>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    storeActingUser(user);
    return user;
  },
  logout: () => storeActingUser(null),
  getActingUser: getStoredActingUser,
  onUnauthorized,

  getLeaveTypes: () => request<LeaveType[]>("/leave-types"),
  getMyBalances: () => request<Balance[]>("/me/balances"),

  getMyRequests: (status?: string) =>
    request<LeaveRequest[]>(`/leave-requests?scope=mine${status ? `&status=${status}` : ""}`),
  getTeamQueue: (status?: string) =>
    request<LeaveRequest[]>(`/leave-requests?scope=team${status ? `&status=${status}` : ""}`),

  submitLeaveRequest: (input: SubmitLeaveRequestInput) =>
    request<LeaveRequest>("/leave-requests", { method: "POST", body: JSON.stringify(input) }),
  approveRequest: (id: number) =>
    request<LeaveRequest>(`/leave-requests/${id}/approve`, { method: "POST" }),
  rejectRequest: (id: number, comment?: string) =>
    request<LeaveRequest>(`/leave-requests/${id}/reject`, {
      method: "POST",
      body: JSON.stringify({ comment }),
    }),
};
