import { render, screen } from "@testing-library/react";

import Sidebar from "@/components/layout/sidebar";

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      getUser: jest.fn(async () => ({ data: { user: null } })),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: jest.fn(async () => ({ data: null })),
        }),
      }),
    }),
  }),
}));

jest.mock("@/lib/onboarding/session", () => ({
  loadLocalProfile: jest.fn(() => null),
  getStoredSessionId: jest.fn(() => null),
}));

describe("Sidebar", () => {
  it("renders navigation items", () => {
    render(<Sidebar />);

    expect(screen.getByText(/ego workspace/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /onboarding/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /chat/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /disputes/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /protocol/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /negotiation/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /resolution/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /multi-party/i })).toBeInTheDocument();
  });
});
