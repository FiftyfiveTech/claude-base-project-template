import { useEffect, useState } from "react";
import { api, type ActingUser } from "./api/client.js";
import { AppShell, type Screen } from "./components/AppShell.js";
import { ApprovalsPage } from "./components/ApprovalsPage.js";
import { DashboardPage } from "./components/DashboardPage.js";
import { LoginPage } from "./components/LoginPage.js";
import { ProfilePage } from "./components/ProfilePage.js";
import { Toast, type ToastState } from "./components/Toast.js";

function defaultScreenFor(role: ActingUser["role"]): Screen {
  return role === "manager" ? "approvals" : "dashboard";
}

export function App() {
  const [user, setUser] = useState<ActingUser | null>(() => api.getActingUser());
  const [screen, setScreen] = useState<Screen>(() => defaultScreenFor(user?.role ?? "employee"));
  const [toast, setToast] = useState<ToastState | null>(null);

  // A 401 from any header-gated call means the stored identity is gone or
  // invalid server-side; client.ts already clears localStorage for it, but
  // this state also has to clear or the app keeps rendering the
  // authenticated shell (and keeps failing every request) with no way back
  // to the login screen short of a manual refresh.
  useEffect(() => {
    api.onUnauthorized(() => setUser(null));
  }, []);

  function showToast(message: string, variant: "success" | "error" = "success") {
    setToast({ message, variant });
  }

  async function handleLogin(email: string, password: string) {
    const loggedInUser = await api.login(email, password);
    setUser(loggedInUser);
    setScreen(defaultScreenFor(loggedInUser.role));
  }

  function handleSignOut() {
    api.logout();
    setUser(null);
  }

  if (!user) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <>
      <AppShell user={user} screen={screen} onNavigate={setScreen} onSignOut={handleSignOut}>
        {screen === "dashboard" && user.role === "employee" && <DashboardPage onToast={showToast} />}
        {screen === "approvals" && user.role === "manager" && <ApprovalsPage onToast={showToast} />}
        {screen === "profile" && <ProfilePage user={user} onToast={showToast} />}
      </AppShell>
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
