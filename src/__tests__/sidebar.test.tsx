import { render, screen } from "@testing-library/react";

import Sidebar from "@/components/layout/sidebar";

describe("Sidebar", () => {
  it("renders navigation items", () => {
    render(<Sidebar />);

    expect(screen.getByText(/ego workspace/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /onboarding/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /chat/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /disputes/i })).toBeInTheDocument();
  });
});
