import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { LeaveType } from "../api/client.js";
import { ApplyLeaveModal } from "./ApplyLeaveModal.js";

const LEAVE_TYPES: LeaveType[] = [
  { id: 1, name: "Casual", defaultDaysPerYear: 10 },
  { id: 4, name: "Unpaid", defaultDaysPerYear: null },
];

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.selectOptions(screen.getByLabelText(/leave type/i), "1");
  await user.type(screen.getByLabelText(/start date/i), "2026-08-10");
  await user.type(screen.getByLabelText(/end date/i), "2026-08-12");
  await user.type(screen.getByLabelText(/reason/i), "Family event");
}

describe("ApplyLeaveModal", () => {
  it("keeps submit disabled until every field is filled", async () => {
    const user = userEvent.setup();
    render(<ApplyLeaveModal leaveTypes={LEAVE_TYPES} onClose={vi.fn()} onSubmit={vi.fn()} />);

    const submit = screen.getByRole("button", { name: /submit request/i });
    expect(submit).toBeDisabled();

    await fillValidForm(user);
    expect(submit).toBeEnabled();
  });

  it("disables submit and shows an inline error when the end date precedes the start date", async () => {
    const user = userEvent.setup();
    render(<ApplyLeaveModal leaveTypes={LEAVE_TYPES} onClose={vi.fn()} onSubmit={vi.fn()} />);

    await user.selectOptions(screen.getByLabelText(/leave type/i), "1");
    await user.type(screen.getByLabelText(/start date/i), "2026-08-12");
    await user.type(screen.getByLabelText(/end date/i), "2026-08-10");
    await user.type(screen.getByLabelText(/reason/i), "Family event");

    expect(screen.getByText(/end date must be on or after/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit request/i })).toBeDisabled();
  });

  it("submits the exact typed values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<ApplyLeaveModal leaveTypes={LEAVE_TYPES} onClose={vi.fn()} onSubmit={onSubmit} />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /submit request/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      leaveTypeId: 1,
      startDate: "2026-08-10",
      endDate: "2026-08-12",
      reason: "Family event",
    });
  });

  it("shows the server's refusal message inline instead of closing (AC-3/AC-4)", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error("Requested 5 day(s) of Casual; only 3 remaining."));
    render(<ApplyLeaveModal leaveTypes={LEAVE_TYPES} onClose={vi.fn()} onSubmit={onSubmit} />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /submit request/i }));

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/only 3 remaining/i),
    );
  });
});
