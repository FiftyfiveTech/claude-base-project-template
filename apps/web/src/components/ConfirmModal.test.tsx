import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ConfirmModal, type ConfirmRequest } from "./ConfirmModal.js";

const APPROVE: ConfirmRequest = { kind: "approve", requestId: 1, employeeName: "Arjun Rao" };
const REJECT_A: ConfirmRequest = { kind: "reject", requestId: 1, employeeName: "Arjun Rao" };
const REJECT_B: ConfirmRequest = { kind: "reject", requestId: 2, employeeName: "Meera Nair" };

describe("ConfirmModal", () => {
  it("does not carry a typed rejection reason over to a different request", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <ConfirmModal confirm={REJECT_A} onDismiss={vi.fn()} onConfirm={vi.fn().mockResolvedValue(undefined)} />,
    );

    await user.type(screen.getByLabelText(/reason for rejection/i), "Team is short-staffed");
    expect(screen.getByRole("button", { name: "Reject" })).toBeEnabled();

    rerender(<ConfirmModal confirm={REJECT_B} onDismiss={vi.fn()} onConfirm={vi.fn().mockResolvedValue(undefined)} />);

    expect(screen.getByLabelText(/reason for rejection/i)).toHaveValue("");
    expect(screen.getByRole("button", { name: "Reject" })).toBeDisabled();
  });

  it("disables Approve while a confirm is in flight, so a double-click can't fire twice", async () => {
    const user = userEvent.setup();
    let resolveConfirm: () => void = () => {};
    const onConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveConfirm = resolve;
        }),
    );
    render(<ConfirmModal confirm={APPROVE} onDismiss={vi.fn()} onConfirm={onConfirm} />);

    const approveButton = screen.getByRole("button", { name: "Approve" });
    await user.click(approveButton);
    await user.click(approveButton);

    expect(onConfirm).toHaveBeenCalledTimes(1);
    resolveConfirm();
  });

  it("calls onDismiss on Escape", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<ConfirmModal confirm={APPROVE} onDismiss={onDismiss} onConfirm={vi.fn()} />);

    await user.keyboard("{Escape}");

    expect(onDismiss).toHaveBeenCalled();
  });
});
