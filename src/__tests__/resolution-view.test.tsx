import { render, screen } from "@testing-library/react";

import ResolutionView from "@/components/resolution/resolution-view";

const builder = {
  order: () => builder,
  eq: () => builder,
  neq: () => builder,
  in: () => builder,
  limit: () => builder,
  then: (resolve: (value: { data: [] }) => void) =>
    Promise.resolve({ data: [] }).then(resolve),
};

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      getUser: jest.fn(async () => ({ data: { user: null } })),
    },
    from: () => ({
      select: () => builder,
      update: jest.fn(() => ({
        eq: jest.fn(async () => ({})),
      })),
      insert: jest.fn(async () => ({})),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  getStoredSessionId: jest.fn(() => "session"),
}));

describe("ResolutionView", () => {
  it("renders resolution section", async () => {
    render(<ResolutionView />);

    expect(
      screen.getByRole("heading", { name: /approve or reject proposals/i })
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/no active disputes awaiting resolution/i)
    ).toBeInTheDocument();
  });
});
