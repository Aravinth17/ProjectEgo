import { render, screen } from "@testing-library/react";

import DisputeForm from "@/components/disputes/dispute-form";

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      getUser: jest.fn(async () => ({ data: { user: null } })),
    },
    from: () => ({
      insert: jest.fn(async () => ({})),
    }),
  }),
}));

describe("DisputeForm", () => {
  it("renders dispute form fields", () => {
    render(<DisputeForm />);

    expect(
      screen.getByRole("heading", { name: /start a new dispute/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/dispute title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/summary/i)).toBeInTheDocument();
  });
});
