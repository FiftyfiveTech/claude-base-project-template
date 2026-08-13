import { useActingUser } from "./hooks/useActingUser.js";
import { UserSwitcher } from "./components/UserSwitcher.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";

export function App() {
  const { actingUser, setActingUser } = useActingUser();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-xl font-bold">LeaveDesk</h1>
        <UserSwitcher actingUser={actingUser} onChange={setActingUser} />
      </header>
      <main>
        <Dashboard actingUser={actingUser} />
      </main>
    </div>
  );
}
