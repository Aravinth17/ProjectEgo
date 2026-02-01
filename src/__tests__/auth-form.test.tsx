import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AuthForm from "@/components/auth/auth-form";

const signInWithPassword = jest.fn(async () => ({ error: null }));
const signUp = jest.fn(async () => ({ error: null }));
const signInWithOAuth = jest.fn(async () => ({ error: null }));

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      signInWithPassword,
      signUp,
      signInWithOAuth,
    },
  }),
}));

describe("AuthForm", () => {
  it("renders sign in fields", () => {
    render(<AuthForm />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
  });

  it("toggles to sign up", async () => {
    const user = userEvent.setup();
    render(<AuthForm />);

    await user.click(screen.getByRole("button", { name: /create one/i }));

    expect(
      screen.getByRole("button", { name: /create account/i })
    ).toBeInTheDocument();
  });
});
