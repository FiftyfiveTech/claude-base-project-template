import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ActingUser } from "../api/client.js";

export type Screen = "dashboard" | "approvals" | "profile";

const NAV_FOR_ROLE: Record<ActingUser["role"], { key: Screen; label: string }[]> = {
  employee: [
    { key: "dashboard", label: "Dashboard" },
    { key: "profile", label: "Profile" },
  ],
  manager: [
    { key: "approvals", label: "Approvals" },
    { key: "profile", label: "Profile" },
  ],
};

export function AppShell({
  user,
  screen,
  onNavigate,
  onSignOut,
  children,
}: {
  user: ActingUser;
  screen: Screen;
  onNavigate: (screen: Screen) => void;
  onSignOut: () => void;
  children: ReactNode;
}) {
  const [avatarOpen, setAvatarOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  useEffect(() => {
    if (!avatarOpen) return;
    function onPointerDown(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setAvatarOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [avatarOpen]);

  return (
    <div>
      <header className="sticky top-0 z-20 border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8">
          <div className="flex items-center gap-8">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-[10px] font-semibold text-on-accent">
              LD
            </div>
            <nav aria-label="Main" className="flex items-center gap-1">
              {NAV_FOR_ROLE[user.role].map((link) => (
                <button
                  key={link.key}
                  onClick={() => onNavigate(link.key)}
                  aria-current={screen === link.key ? "page" : undefined}
                  className={`h-9 cursor-pointer rounded-md border-none px-3 text-sm font-medium ${
                    screen === link.key ? "bg-surface-2 text-accent" : "bg-transparent text-body"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
          <div ref={menuRef} className="relative flex items-center gap-2">
            <button
              onClick={() => setAvatarOpen((v) => !v)}
              aria-label="Account"
              aria-expanded={avatarOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-accent text-xs font-semibold text-on-accent"
            >
              {initials}
            </button>
            {avatarOpen && (
              <div className="absolute top-13 right-0 z-30 w-48 rounded-lg border border-line bg-surface p-1.5 shadow-lg">
                <div className="mb-1.5 border-b border-line-2 px-2.5 pt-2 pb-2.5">
                  <div className="text-sm font-medium text-ink">{user.name}</div>
                  <div className="text-xs text-muted">{user.role === "manager" ? "HR admin" : "Employee"}</div>
                </div>
                <button
                  onClick={() => {
                    setAvatarOpen(false);
                    onNavigate("profile");
                  }}
                  className="w-full cursor-pointer rounded-md border-none bg-transparent px-2.5 py-2 text-left text-sm text-body"
                >
                  Profile
                </button>
                <button
                  onClick={onSignOut}
                  className="w-full cursor-pointer rounded-md border-none bg-transparent px-2.5 py-2 text-left text-sm text-body"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12">{children}</main>
    </div>
  );
}
