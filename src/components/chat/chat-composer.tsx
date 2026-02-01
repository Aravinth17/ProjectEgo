"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const MAX_LENGTH = 800;

type ChatComposerProps = {
  onSend: (message: string) => Promise<void>;
  isSending: boolean;
};

export default function ChatComposer({ onSend, isSending }: ChatComposerProps) {
  const [value, setValue] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    await onSend(trimmed);
    setValue("");
  };

  return (
    <form
      className="space-y-3 rounded-2xl border border-border/60 bg-white/90 p-4 shadow-sm"
      onSubmit={handleSubmit}
    >
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Draft your message to your AAE..."
        rows={4}
        maxLength={MAX_LENGTH}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>{value.length} / {MAX_LENGTH}</span>
        <Button type="submit" disabled={isSending || value.trim().length === 0}>
          {isSending ? "Sending..." : "Send"}
        </Button>
      </div>
    </form>
  );
}
