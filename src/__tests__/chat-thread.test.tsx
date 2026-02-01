import { render, screen } from "@testing-library/react";

import ChatThread from "@/components/chat/chat-thread";

const messages = [
  {
    id: "1",
    content: "Hello there",
    role: "user" as const,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    content: "Hi! How can I help?",
    role: "aae" as const,
    created_at: new Date().toISOString(),
  },
];

describe("ChatThread", () => {
  it("renders messages", () => {
    render(<ChatThread messages={messages} />);

    expect(screen.getByText(/hello there/i)).toBeInTheDocument();
    expect(screen.getByText(/your aae/i)).toBeInTheDocument();
  });
});
