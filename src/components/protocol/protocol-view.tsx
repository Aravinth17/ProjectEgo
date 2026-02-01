"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { getStoredSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { AaeConsent, AaeProtocolMessage } from "@/lib/protocol/types";

const statusStyles: Record<AaeConsent["status"], string> = {
  pending: "bg-amber-100/70 text-amber-800",
  approved: "bg-emerald-100/70 text-emerald-700",
  declined: "bg-rose-100/70 text-rose-700",
};

export default function ProtocolView() {
  const [recipientEmail, setRecipientEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [consents, setConsents] = useState<AaeConsent[]>([]);
  const [selectedConsent, setSelectedConsent] = useState<AaeConsent | null>(null);
  const [messages, setMessages] = useState<AaeProtocolMessage[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const loadConsents = async () => {
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;
    const email = authData.user?.email ?? null;
    const sessionId = getStoredSessionId();

    let query = supabase
      .from("aae_consents")
      .select("id,requester_id,session_id,recipient_email,purpose,status,created_at")
      .order("created_at", { ascending: false });

    if (userId) {
      query = query.or(`requester_id.eq.${userId},recipient_email.eq.${email}`);
    } else if (sessionId) {
      query = query.eq("session_id", sessionId);
    }

    const { data } = await query;
    setConsents((data as AaeConsent[]) ?? []);
    if (!selectedConsent && data && data.length > 0) {
      setSelectedConsent(data[0] as AaeConsent);
    }
  };

  const loadMessages = async (consentId: string) => {
    const { data } = await supabase
      .from("aae_protocol_messages")
      .select("id,consent_id,sender,message,created_at")
      .eq("consent_id", consentId)
      .order("created_at", { ascending: true });

    setMessages((data as AaeProtocolMessage[]) ?? []);
  };

  useEffect(() => {
    loadConsents();
  }, []);

  useEffect(() => {
    if (selectedConsent) {
      loadMessages(selectedConsent.id);
    }
  }, [selectedConsent?.id]);

  const handleRequest = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id ?? null;
      const sessionId = getStoredSessionId();

      await supabase.from("aae_consents").insert({
        requester_id: userId,
        session_id: sessionId,
        recipient_email: recipientEmail,
        purpose,
        status: "pending",
      });

      setRecipientEmail("");
      setPurpose("");
      setStatus("Consent request sent.");
      await loadConsents();
    } catch (error) {
      const err = error as Error;
      setStatus(err.message || "Unable to send consent request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDecision = async (consent: AaeConsent, nextStatus: AaeConsent["status"]) => {
    await supabase
      .from("aae_consents")
      .update({ status: nextStatus })
      .eq("id", consent.id);
    await loadConsents();
  };

  const handleSendMessage = async (message: string) => {
    if (!selectedConsent) return;
    await supabase.from("aae_protocol_messages").insert({
      consent_id: selectedConsent.id,
      sender: "aae",
      message,
    });
    await loadMessages(selectedConsent.id);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                AAE handshake
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                Request consent
              </h2>
              <p className="text-sm text-muted-foreground">
                Invite another party to let your AAEs coordinate behind the scenes.
              </p>
            </div>
            <form className="space-y-4" onSubmit={handleRequest}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="recipient">
                  Recipient email
                </label>
                <Input
                  id="recipient"
                  type="email"
                  value={recipientEmail}
                  onChange={(event) => setRecipientEmail(event.target.value)}
                  placeholder="partner@company.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="purpose">
                  Purpose
                </label>
                <Textarea
                  id="purpose"
                  value={purpose}
                  onChange={(event) => setPurpose(event.target.value)}
                  placeholder="Explain what the AAEs should align on."
                  rows={3}
                  required
                />
              </div>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send consent request"}
              </Button>
            </form>
            {status ? (
              <p className="rounded-2xl border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                {status}
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Consent inbox</h3>
              <Button variant="ghost" size="sm" onClick={loadConsents}>
                Refresh
              </Button>
            </div>
            <div className="space-y-3">
              {consents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No consent requests yet.
                </p>
              ) : (
                consents.map((consent) => (
                  <button
                    key={consent.id}
                    type="button"
                    onClick={() => setSelectedConsent(consent)}
                    className="w-full rounded-2xl border border-border/60 bg-white px-4 py-3 text-left transition hover:border-foreground/30"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {consent.recipient_email ?? "Unknown recipient"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {consent.purpose}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[consent.status]}`}
                      >
                        {consent.status}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
            {selectedConsent?.status === "pending" ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleDecision(selectedConsent, "declined")}
                >
                  Decline
                </Button>
                <Button onClick={() => handleDecision(selectedConsent, "approved")}>
                  Approve
                </Button>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60 bg-white/90 shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Cross-AAE channel
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              Alignment log
            </h3>
            <p className="text-sm text-muted-foreground">
              Approved AAEs can exchange context here once consent is granted.
            </p>
          </div>
          <Separator />
          <div className="space-y-3">
            {messages.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Select a consent to view messages.
              </p>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm text-foreground"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {message.sender === "aae" ? "Your AAE" : "Counterparty AAE"}
                  </p>
                  <p>{message.message}</p>
                </div>
              ))
            )}
          </div>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const message = String(formData.get("message") ?? "").trim();
              if (!message || selectedConsent?.status !== "approved") return;
              void handleSendMessage(message);
              event.currentTarget.reset();
            }}
          >
            <Textarea
              name="message"
              placeholder="Send a note once consent is approved..."
              rows={3}
              disabled={!selectedConsent || selectedConsent.status !== "approved"}
            />
            <Button
              type="submit"
              disabled={!selectedConsent || selectedConsent.status !== "approved"}
            >
              Send to AAE channel
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
