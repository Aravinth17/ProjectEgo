import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/chat/types";

const roleLabels: Record<ChatMessage["role"], string> = {
  user: "You",
  aae: "Your AAE",
};

type ChatThreadProps = {
  messages: ChatMessage[];
};

export default function ChatThread({ messages }: ChatThreadProps) {
  if (messages.length === 0) {
    return (
      <Card className="border-dashed border-border/60 bg-white/70">
        <CardContent className="p-6 text-sm text-muted-foreground">
          No messages yet. Start the conversation and your AAE will respond.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <Card
          key={message.id}
          className={cn(
            "border-border/60 shadow-sm",
            message.role === "user"
              ? "bg-white"
              : "bg-gradient-to-br from-white via-zinc-50 to-zinc-100"
          )}
        >
          <CardContent className="space-y-2 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {roleLabels[message.role]}
            </p>
            <p className="text-sm text-foreground">{message.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
