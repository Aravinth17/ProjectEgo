import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import ChatView from "@/components/chat/chat-view";
import { Button } from "@/components/ui/button";

export default function ChatPage() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Ego chat
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Real-time dispute conversation
          </h1>
        </div>
        <Button asChild variant="ghost">
          <Link href="/">Back to workspace</Link>
        </Button>
      </div>
      <ChatView />
    </AppShell>
  );
}
