import { useState } from "react";

export function LeaveRequestForm({ leaveTypes, onSubmit }) {
  const [leaveTypeId, setLeaveTypeId] = useState(leaveTypes[0]?.id ?? "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [fieldError, setFieldError] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError(null);

    if (!leaveTypeId || !startDate || !endDate) {
      setFieldError("Leave type, start date, and end date are all required.");
      return;
    }
    if (endDate < startDate) {
      setFieldError("End date must be on or after the start date.");
      return;
    }
    setFieldError(null);

    setSubmitting(true);
    try {
      await onSubmit({ leaveTypeId: Number(leaveTypeId), startDate, endDate, reason });
      setStartDate("");
      setEndDate("");
      setReason("");
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-border bg-surface p-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="leaveType" className="block text-sm font-medium text-text-secondary">
            Leave type
          </label>
          <select
            id="leaveType"
            className="mt-1 w-full rounded border border-border px-2 py-1.5"
            value={leaveTypeId}
            onChange={(e) => setLeaveTypeId(e.target.value)}
          >
            {leaveTypes.map((lt) => (
              <option key={lt.id} value={lt.id}>
                {lt.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-text-secondary">
            Start date
          </label>
          <input
            id="startDate"
            type="date"
            className="mt-1 w-full rounded border border-border px-2 py-1.5"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-text-secondary">
            End date
          </label>
          <input
            id="endDate"
            type="date"
            className="mt-1 w-full rounded border border-border px-2 py-1.5"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-text-secondary">
          Reason (optional)
        </label>
        <input
          id="reason"
          type="text"
          className="mt-1 w-full rounded border border-border px-2 py-1.5"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </div>

      {fieldError && <p className="text-sm text-danger">{fieldError}</p>}
      {submitError && <p className="text-sm text-danger">{submitError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-accent px-4 py-2 font-medium text-white disabled:opacity-50"
      >
        {submitting ? "Submitting…" : "Request leave"}
      </button>
    </form>
  );
}
