const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = "GET", body, actingUser } = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-acting-user": actingUser,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(payload?.error?.message ?? "Request failed.", res.status);
  }

  return payload.data;
}

export const api = {
  getMe: (actingUser) => request("/me", { actingUser }),
  getLeaveTypes: (actingUser) => request("/leave-types", { actingUser }),
  getMyBalances: (actingUser) => request("/leave-balances/me", { actingUser }),
  getMyLeaveRequests: (actingUser) => request("/leave-requests", { actingUser }),
  createLeaveRequest: (actingUser, body) =>
    request("/leave-requests", { method: "POST", body, actingUser }),
};
