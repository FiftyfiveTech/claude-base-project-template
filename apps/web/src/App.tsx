import { ActingAsSwitcher } from "./components/ActingAsSwitcher.js";
import { ApiStatus } from "./components/ApiStatus.js";

export function App() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">LeaveDesk</h1>
        <ActingAsSwitcher />
      </header>
      <main>
        <ApiStatus />
      </main>
    </div>
  );
}
