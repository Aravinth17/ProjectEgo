"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { getStoredSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  NegotiationMessage,
  NegotiationProposal,
  ProposalStatus,
} from "@/lib/negotiation/types";

const statusColors: Record<ProposalStatus, string> = {
  pending: "bg-amber-100/70 text-amber-800",
  accepted: "bg-emerald-100/70 text-emerald-700",
  rejected: "bg-rose-100/70 text-rose-700",
  countered: "bg-sky-100/70 text-sky-700",
};

const stubbedAaeResponse = (message: string) =>
  `Here’s a balanced response draft: ${message.slice(0, 120)}${
    message.length > 120 ? "…" : ""
  }`;

const stubbedProposal = (message: string) => ({
  title: "Aligned next steps",
  terms: `Proposed path: ${message.slice(0, 180)}${
    message.length > 180 ? "…" : ""
  }`,
});

export default function NegotiationView() {
  const [messages, setMessages] = useState<NegotiationMessage[]>([]);
  const [proposals, setProposals] = useState<NegotiationProposal[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [counterDraft, setCounterDraft] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  useEffect(() => {
    setSessionId(getStoredSessionId());
  }, []);

  useEffect(() => {
    const load = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const currentUserId = authData.user?.id ?? null;
      setUserId(currentUserId);

      const filterKey = currentUserId ? "user_id" : "session_id";
      const filterValue = currentUserId ?? sessionId;
      if (!filterValue) return;

      const { data: messageData } = await supabase
        .from("negotiation_messages")
        .select("id,content,sender,created_at")
        .eq(filterKey, filterValue)
        .order("created_at", { ascending: true });

      const { data: proposalData } = await supabase
        .from("negotiation_proposals")
        .select("id,title,terms,status,created_at")
        .eq(filterKey, filterValue)
        .order("created_at", { ascending: false });

      setMessages((messageData as NegotiationMessage[]) ?? []);
      setProposals((proposalData as NegotiationProposal[]) ?? []);
    };

    if (sessionId) {
      load();
    }
  }, [sessionId, supabase]);

  const insertMessage = async (content: string, sender: "user" | "aae") => {
    const { data } = await supabase
      .from("negotiation_messages")
      .insert({
        content,
        sender,
        user_id: userId,
        session_id: sessionId,
      })
      .select("id,content,sender,created_at")
      .single();

    if (data) {
      setMessages((prev) => [...prev, data as NegotiationMessage]);
    }
  };

  const handleSendMessage = async () => {
    const trimmed = messageInput.trim();
    if (!trimmed) return;
    setIsSending(true);
    setMessageInput("");

    await insertMessage(trimmed, "user");

    setTimeout(async () => {
      await insertMessage(stubbedAaeResponse(trimmed), "aae");
    }, 500);

    setIsSending(false);
  };

  const handleGenerateProposal = async () => {
    const seed = messages[messages.length - 1]?.content ?? "Keep alignment steady.";
    const proposal = stubbedProposal(seed);
    const { data } = await supabase
      .from("negotiation_proposals")
      .insert({
        title: proposal.title,
        terms: proposal.terms,
        status: "pending",
        user_id: userId,
        session_id: sessionId,
      })
      .select("id,title,terms,status,created_at")
      .single();

    if (data) {
      setProposals((prev) => [data as NegotiationProposal, ...prev]);
    }
  };

  const updateProposalStatus = async (proposal: NegotiationProposal, status: ProposalStatus) => {
    await supabase
      .from("negotiation_proposals")
      .update({ status })
      .eq("id", proposal.id);
    setProposals((prev) =>
      prev.map((item) => (item.id === proposal.id ? { ...item, status } : item))
    );
  };

  const handleCounter = async (proposal: NegotiationProposal) => {
    const draft = counterDraft[proposal.id]?.trim();
    if (!draft) return;
    await supabase
      .from("negotiation_proposals")
      .update({ status: "countered", terms: draft })
      .eq("id", proposal.id);

    setProposals((prev) =>
      prev.map((item) =>
        item.id === proposal.id ? { ...item, status: "countered", terms: draft } : item
      )
    );
    setCounterDraft((prev) => ({ ...prev, [proposal.id]: "" }));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Negotiation channel
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                AAE message exchange
              </h2>
            </div>
            <div className="space-y-3">
              {messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Start the conversation and the AAE will respond with a draft.
                </p>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm text-foreground"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {message.sender === "aae" ? "Your AAE" : "You"}
                    </p>
                    <p>{message.content}</p>
                  </div>
                ))
              )}
            </div>
            <Separator />
            <div className="space-y-3">
              <Textarea
                value={messageInput}
                onChange={(event) => setMessageInput(event.target.value)}
                placeholder="Share context for your AAE..."
                rows={3}
              />
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={handleSendMessage} disabled={isSending}>
                  {isSending ? "Sending..." : "Send to AAE"}
                </Button>
                <Button variant="outline" onClick={handleGenerateProposal}>
                  Generate proposal
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60 bg-white/90 shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Proposal studio
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              Active proposals
            </h3>
          </div>
          {proposals.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No proposals yet. Generate one from the conversation.
            </p>
          ) : (
            proposals.map((proposal) => (
              <div
                key={proposal.id}
                className="rounded-2xl border border-border/60 bg-muted/20 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {proposal.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {new Date(proposal.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[proposal.status]}`}
                  >
                    {proposal.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {proposal.terms}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateProposalStatus(proposal, "rejected")}
                  >
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateProposalStatus(proposal, "accepted")}
                  >
                    Accept
                  </Button>
                </div>
                <div className="mt-4 space-y-2">
                  <Input
                    value={counterDraft[proposal.id] ?? ""}
                    onChange={(event) =>
                      setCounterDraft((prev) => ({
                        ...prev,
                        [proposal.id]: event.target.value,
                      }))
                    }
                    placeholder="Add a counter-proposal"
                  />
                  <Button size="sm" onClick={() => handleCounter(proposal)}>
                    Send counter
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
