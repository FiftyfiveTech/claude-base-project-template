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
  onConfirm: (comment?: string) => void;
}) {
  const [reason, setReason] = useState("");

  // Without this, a rejection reason typed for one request would still be
  // sitting in the textarea (and already past the disabled-until-typed
  // check) the next time a different request is opened for reject.
  useEffect(() => {
    setReason("");
  }, [confirm?.requestId, confirm?.kind]);

  if (!confirm) return null;

  const isReject = confirm.kind === "reject";
  const disabled = isReject && !reason.trim();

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
              className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none"
            />
            <p className="text-xs text-muted">The employee sees this reason on their request.</p>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onDismiss}
            className="cursor-pointer rounded-lg border-none bg-transparent px-4 py-2.5 text-sm font-medium text-body"
          >
            Back
          </button>
          <button
            onClick={() => onConfirm(isReject ? reason.trim() : undefined)}
            disabled={disabled}
            className={`rounded-lg border-none px-4.5 py-2.5 text-sm font-medium text-on-accent ${
              disabled ? "cursor-not-allowed bg-gray-300" : isReject ? "cursor-pointer bg-error-text" : "cursor-pointer bg-accent"
            }`}
          >
            {isReject ? "Reject" : "Approve"}
          </button>
        </div>
      </div>
    </div>
  );
}
