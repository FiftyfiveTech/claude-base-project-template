import { useEffect, useState } from "react";

export interface ConfirmRequest {
  kind: "approve" | "reject";
  requestId: number;
  employeeName: string;
}

export function ConfirmModal({
  confirm,
  onDismiss,
  onConfirm,
}: {
  confirm: ConfirmRequest | null;
  onDismiss: () => void;
  onConfirm: (comment?: string) => Promise<void>;
}) {
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Without this, a rejection reason typed for one request would still be
  // sitting in the textarea (and already past the disabled-until-typed
  // check) the next time a different request is opened for reject.
  useEffect(() => {
    setReason("");
    setSubmitting(false);
  }, [confirm?.requestId, confirm?.kind]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onDismiss();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onDismiss]);

  if (!confirm) return null;

  const isReject = confirm.kind === "reject";
  const disabled = (isReject && !reason.trim()) || submitting;
  const confirmLabel = isReject ? "Reject" : "Approve";
  const enabledStyle = isReject ? "cursor-pointer bg-error-text" : "cursor-pointer bg-accent";
  const confirmStyle = disabled ? "cursor-not-allowed bg-gray-300" : enabledStyle;

  async function handleConfirm() {
    setSubmitting(true);
    try {
      await onConfirm(isReject ? reason.trim() : undefined);
    } finally {
      // On success the parent unmounts this modal by clearing `confirm`; on
      // a thrown error it stays open, so submitting must reset either way —
      // otherwise a failed confirm would leave Approve/Reject disabled forever.
      setSubmitting(false);
    }
  }

  return (
    <div
      onClick={onDismiss}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg bg-surface p-6 shadow-lg"
      >
        <h2 className="mb-2 text-lg font-semibold text-ink">
          {isReject ? "Reject this request?" : "Approve this request?"}
        </h2>
        <p className="text-sm text-body">
          {isReject
            ? `${confirm.employeeName} will be notified with the reason you give below.`
            : `${confirm.employeeName}'s request will be approved and they will be notified.`}
        </p>

        {isReject && (
          <div className="mt-5 flex flex-col gap-2">
            <label htmlFor="reject-reason" className="text-sm font-medium text-body">
              Reason for rejection
            </label>
            <textarea
              id="reject-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={submitting}
              className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none"
            />
            <p className="text-xs text-muted">The employee sees this reason on their request.</p>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onDismiss}
            disabled={submitting}
            className="cursor-pointer rounded-lg border-none bg-transparent px-4 py-2.5 text-sm font-medium text-body"
          >
            Back
          </button>
          <button
            onClick={handleConfirm}
            disabled={disabled}
            className={`rounded-lg border-none px-4.5 py-2.5 text-sm font-medium text-on-accent ${confirmStyle}`}
          >
            {submitting ? "Working…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
