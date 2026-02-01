import { render, screen } from "@testing-library/react";

import OnboardingForm from "@/components/onboarding/onboarding-form";

jest.mock("@/lib/supabase/client", () => ({
  createSupabaseBrowserClient: () => ({
    auth: {
      getUser: jest.fn(async () => ({ data: { user: null } })),
    },
    from: () => ({
      insert: jest.fn(async () => ({})),
      upsert: jest.fn(async () => ({})),
    }),
  }),
}));

describe("OnboardingForm", () => {
  it("renders onboarding header and questions", () => {
    render(<OnboardingForm />);

    expect(
      screen.getByRole("heading", { name: /build your aae personality/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/when conflict starts, what helps you stay steady/i)
    ).toBeInTheDocument();
  });
});
