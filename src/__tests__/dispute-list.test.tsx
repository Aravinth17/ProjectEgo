import { render, screen } from "@testing-library/react";

import DisputeList from "@/components/disputes/dispute-list";

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      getUser: jest.fn(async () => ({ data: { user: null } })),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          order: jest.fn(async () => ({ data: [] })),
        }),
      }),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  getStoredSessionId: jest.fn(() => "session"),
}));

describe("DisputeList", () => {
  it("renders empty state", async () => {
    render(<DisputeList />);

    expect(await screen.findByText(/no disputes yet/i)).toBeInTheDocument();
  });
});
