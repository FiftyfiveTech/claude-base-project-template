import { useEffect, useRef } from "react";

export interface ToastState {
  message: string;
  variant: "success" | "error";
}

const AUTO_DISMISS_MS = 5200;

export function Toast({ toast, onDismiss }: { toast: ToastState | null; onDismiss: () => void }) {
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!toast) return;
    timer.current = setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => clearTimeout(timer.current);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onMouseEnter={() => clearTimeout(timer.current)}
      onMouseLeave={() => {
        timer.current = setTimeout(onDismiss, AUTO_DISMISS_MS);
      }}
      className="fixed top-20 right-6 z-50 flex max-w-sm items-center gap-2.5 rounded-lg border border-line bg-surface px-3.5 py-3 shadow-lg"
    >
      <span
        className={`h-2 w-2 flex-none rounded-full ${toast.variant === "error" ? "bg-error-text" : "bg-success"}`}
      />
      <span className="text-sm text-ink">{toast.message}</span>
      <button
        onClick={onDismiss}
        aria-label="Dismiss"
        className="ml-1 cursor-pointer border-none bg-transparent p-1 text-muted"
      >
        ✕
      </button>
    </div>
  );
}
