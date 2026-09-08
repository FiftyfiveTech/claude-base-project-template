import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LoginPage } from "./LoginPage.js";

describe("LoginPage", () => {
  it("keeps sign-in disabled until both fields are filled", async () => {
    const user = userEvent.setup();
    render(<LoginPage onLogin={vi.fn()} />);

    const button = screen.getByRole("button", { name: /sign in/i });
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText(/email/i), "arjun.rao@leavedesk.example");
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText(/password/i), "anything");
    expect(button).toBeEnabled();
  });

  it("submits the typed email and password", async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn().mockResolvedValue(undefined);
    render(<LoginPage onLogin={onLogin} />);

    await user.type(screen.getByLabelText(/email/i), "arjun.rao@leavedesk.example");
    await user.type(screen.getByLabelText(/password/i), "anything");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(onLogin).toHaveBeenCalledWith("arjun.rao@leavedesk.example", "anything");
  });

  it("shows an error banner when onLogin rejects", async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn().mockRejectedValue(new Error("No account found for that email."));
    render(<LoginPage onLogin={onLogin} />);

    await user.type(screen.getByLabelText(/email/i), "nobody@leavedesk.example");
    await user.type(screen.getByLabelText(/password/i), "anything");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(/no account found/i));
  });
});
