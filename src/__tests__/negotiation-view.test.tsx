import { render, screen } from "@testing-library/react";

import NegotiationView from "@/components/negotiation/negotiation-view";

const builder = {
  order: () => builder,
  eq: () => builder,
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
      insert: jest.fn(() => ({
        select: () => ({
          single: jest.fn(async () => ({ data: null })),
        }),
      })),
      update: jest.fn(() => ({
        eq: jest.fn(async () => ({})),
      })),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  getStoredSessionId: jest.fn(() => "session"),
}));

describe("NegotiationView", () => {
  it("renders negotiation section", async () => {
    render(<NegotiationView />);

    expect(
      screen.getByRole("heading", { name: /aae message exchange/i })
    ).toBeInTheDocument();
    expect(await screen.findByText(/start the conversation/i)).toBeInTheDocument();
  });
});
