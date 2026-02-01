export type ChatRole = "user" | "aae";

export type ChatMessage = {
  id: string;
  content: string;
  role: ChatRole;
  created_at: string;
};
