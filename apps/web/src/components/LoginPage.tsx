import { useState } from "react";

export function LoginPage({ onLogin }: { onLogin: (email: string, password: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const disabled = !(email && password) || loading;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPassword("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-on-accent">
            LD
          </div>
          <span className="text-sm text-muted">LeaveDesk</span>
        </div>
        <h1 className="mb-6 text-3xl font-semibold tracking-tight text-ink">Sign in</h1>

        {error && (
          <div role="alert" className="mb-4 rounded-lg bg-error-fill px-3.5 py-3 text-sm text-error-text">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="login-email" className="text-sm font-medium text-body">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="login-password" className="text-sm font-medium text-body">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={disabled}
            className={`mt-2 h-10 rounded-lg text-sm font-medium text-on-accent ${
              disabled ? "cursor-not-allowed bg-gray-300" : "cursor-pointer bg-accent"
            }`}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-xs text-muted">
          Accounts are provisioned by HR. Contact your HR admin for access.
        </p>
      </div>
    </div>
  );
}
