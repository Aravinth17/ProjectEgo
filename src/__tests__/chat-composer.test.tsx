import { render, screen } from "@testing-library/react";

import ChatComposer from "@/components/chat/chat-composer";

describe("ChatComposer", () => {
  it("disables submit when empty", () => {
    render(<ChatComposer onSend={jest.fn()} isSending={false} />);

    const button = screen.getByRole("button", { name: /send/i });
    expect(button).toBeDisabled();
  });
});
