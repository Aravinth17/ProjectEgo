"use client";

import { useEffect, useMemo, useState } from "react";

import ChatComposer from "@/components/chat/chat-composer";
import ChatThread from "@/components/chat/chat-thread";
import { getOrCreateSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { ChatMessage } from "@/lib/chat/types";

const buildAaeReply = (message: string) => {
  return (
    "I hear you. Let me reflect the key point and suggest a calm next step: " +
    message.slice(0, 160) +
    (message.length > 160 ? "…" : "")
  );
};

export default function ChatView() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  useEffect(() => {
    setSessionId(getOrCreateSessionId());
  }, []);

  useEffect(() => {
    const loadMessages = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const currentUserId = authData.user?.id ?? null;
      setUserId(currentUserId);

      const filterId = currentUserId ?? sessionId;
      const filterKey = currentUserId ? "user_id" : "session_id";

      if (!filterId) return;

      const { data } = await supabase
        .from("messages")
        .select("id,content,role,created_at")
        .eq(filterKey, filterId)
        .order("created_at", { ascending: true });

      setMessages((data as ChatMessage[]) ?? []);
    };

    if (sessionId) {
      loadMessages();
    }
  }, [sessionId, supabase]);

  useEffect(() => {
    if (!sessionId && !userId) return;

    const filterKey = userId ? "user_id" : "session_id";
    const filterId = userId ?? sessionId;

    if (!filterId) return;

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `${filterKey}=eq.${filterId}`,
        },
        (payload) => {
          const nextMessage = payload.new as ChatMessage;
          setMessages((prev) => {
            if (prev.some((message) => message.id === nextMessage.id)) {
              return prev;
            }
            return [...prev, nextMessage].sort(
              (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
            );
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId, userId, supabase]);

  const handleSend = async (message: string) => {
    if (!sessionId && !userId) return;
    setIsSending(true);

    const { data } = await supabase
      .from("messages")
      .insert({
        content: message,
        role: "user",
        user_id: userId,
        session_id: sessionId,
      })
      .select("id,content,role,created_at")
      .single();

    if (data) {
      setMessages((prev) => [...prev, data as ChatMessage]);
    }

    const reply = buildAaeReply(message);
    setTimeout(async () => {
      await supabase.from("messages").insert({
        content: reply,
        role: "aae",
        user_id: userId,
        session_id: sessionId,
      });
    }, 500);

    setIsSending(false);
  };

  return (
    <div className="space-y-6">
      <ChatThread messages={messages} />
      <ChatComposer onSend={handleSend} isSending={isSending} />
    </div>
  );
}
