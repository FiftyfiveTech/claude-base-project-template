import { useEffect, useState } from "react";
import type { LeaveType, SubmitLeaveRequestInput } from "../api/client.js";

// Full-day only: half-day requests are a PRD "Should" item, gated until the
// Must slice is tested/documented/reviewed — see docs/design.md. No control
// for it is rendered here at all.
export function ApplyLeaveModal({
  leaveTypes,
  onClose,
  onSubmit,
}: {
  leaveTypes: LeaveType[];
  onClose: () => void;
  onSubmit: (input: SubmitLeaveRequestInput) => Promise<void>;
}) {
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const dateError =
    startDate && endDate && endDate < startDate ? "End date must be on or after the start date." : null;

  const disabled =
    !(leaveTypeId && startDate && endDate && reason.trim()) || !!dateError || submitting;

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        leaveTypeId: Number(leaveTypeId),
        startDate,
        endDate,
        reason: reason.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Apply for Leave"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-auto rounded-lg bg-surface shadow-lg"
      >
        <div className="px-6 pt-6">
          <h2 className="mb-5 text-xl font-semibold text-ink">Apply for Leave</h2>
        </div>

        {error && (
          <div role="alert" className="mx-6 mb-4 rounded-lg bg-error-fill px-3.5 py-3 text-sm text-error-text">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-5 px-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="apply-type" className="text-sm font-medium text-body">
              Leave type
            </label>
            <select
              id="apply-type"
              value={leaveTypeId}
              onChange={(e) => setLeaveTypeId(e.target.value)}
              disabled={submitting}
              className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
            >
              <option value="">Select a leave type</option>
              {leaveTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor="apply-start" className="text-xs text-muted">
                Start date
              </label>
              <input
                id="apply-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={submitting}
                className="h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor="apply-end" className="text-xs text-muted">
                End date
              </label>
              <input
                id="apply-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={submitting}
                className={`h-10 rounded-lg border px-3 text-sm text-ink ${
                  dateError ? "border-error-text bg-error-fill" : "border-line bg-surface"
                }`}
              />
            </div>
          </div>
          {dateError && <p className="-mt-3 text-xs text-error-text">{dateError}</p>}

          <div className="flex flex-col gap-2">
            <label htmlFor="apply-reason" className="text-sm font-medium text-body">
              Reason
            </label>
            <textarea
              id="apply-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={submitting}
              className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 p-6">
          <button
            onClick={onClose}
            className="cursor-pointer rounded-lg border-none bg-transparent px-4 py-2.5 text-sm font-medium text-body"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={disabled}
            className={`rounded-lg border-none px-4.5 py-2.5 text-sm font-medium text-on-accent ${
              disabled ? "cursor-not-allowed bg-gray-300" : "cursor-pointer bg-accent"
            }`}
          >
            {submitting ? "Submitting…" : "Submit Request"}
          </button>
        </div>
      </div>
    </div>
  );
}
