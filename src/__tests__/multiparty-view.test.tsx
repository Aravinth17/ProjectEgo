import { render, screen } from "@testing-library/react";

import MultipartyView from "@/components/multiparty/multiparty-view";

const builder = {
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
      insert: jest.fn(async () => ({})),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  getOrCreateSessionId: jest.fn(() => "session"),
}));

describe("MultipartyView", () => {
  it("renders trip planning scenario", async () => {
    render(<MultipartyView />);

    expect(
      screen.getByRole("heading", { name: /trip planning alignment/i })
    ).toBeInTheDocument();
    expect(await screen.findByText("Participants")).toBeInTheDocument();
  });
});
