import { render, screen } from "@testing-library/react";

import ProtocolView from "@/components/protocol/protocol-view";

const builder = {
  order: () => builder,
  eq: () => builder,
  or: () => builder,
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
      insert: jest.fn(async () => ({})),
      update: jest.fn(() => ({
        eq: jest.fn(async () => ({})),
      })),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  getStoredSessionId: jest.fn(() => "session"),
}));

describe("ProtocolView", () => {
  it("renders consent request section", async () => {
    render(<ProtocolView />);

    expect(
      screen.getByRole("heading", { name: /request consent/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/recipient email/i)).toBeInTheDocument();
    expect(await screen.findByText(/no consent requests yet/i)).toBeInTheDocument();
  });
});
