"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getStoredSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Dispute } from "@/lib/disputes/types";
import type { NegotiationProposal } from "@/lib/negotiation/types";
import type { Notification } from "@/lib/resolution/types";

export default function ResolutionView() {
  const [dispute, setDispute] = useState<Dispute | null>(null);
  const [proposals, setProposals] = useState<NegotiationProposal[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const loadData = async () => {
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;
    const sessionId = getStoredSessionId();

    const filterKey = userId ? "owner_id" : "session_id";
    const filterValue = userId ?? sessionId;

    if (!filterValue) return;

    const { data: disputes } = await supabase
      .from("disputes")
      .select("id,title,description,status,created_at")
      .eq(filterKey, filterValue)
      .neq("status", "resolved")
      .order("created_at", { ascending: false })
      .limit(1);

    setDispute(disputes?.[0] ?? null);

    const { data: proposalData } = await supabase
      .from("negotiation_proposals")
      .select("id,title,terms,status,created_at")
      .eq(userId ? "user_id" : "session_id", filterValue)
      .in("status", ["pending", "accepted", "countered"])
      .order("created_at", { ascending: false });

    setProposals((proposalData as NegotiationProposal[]) ?? []);

    const { data: notificationData } = await supabase
      .from("notifications")
      .select("id,title,body,created_at")
      .eq(userId ? "user_id" : "session_id", filterValue)
      .order("created_at", { ascending: false })
      .limit(5);

    setNotifications((notificationData as Notification[]) ?? []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const pushNotification = async (title: string, body: string) => {
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;
    const sessionId = getStoredSessionId();
    await supabase.from("notifications").insert({
      title,
      body,
      user_id: userId,
      session_id: sessionId,
    });
  };

  const handleApprove = async (proposal: NegotiationProposal) => {
    setStatus(null);
    await supabase
      .from("negotiation_proposals")
      .update({ status: "accepted" })
      .eq("id", proposal.id);

    if (dispute) {
      await supabase.from("disputes").update({ status: "resolved" }).eq("id", dispute.id);
    }

    await pushNotification(
      "Resolution executed",
      `Proposal “${proposal.title}” approved and dispute closed.`
    );

    setStatus("Resolution executed and dispute closed.");
    await loadData();
  };

  const handleReject = async (proposal: NegotiationProposal) => {
    setStatus(null);
    await supabase
      .from("negotiation_proposals")
      .update({ status: "rejected" })
      .eq("id", proposal.id);

    await pushNotification(
      "Proposal rejected",
      `Proposal “${proposal.title}” was rejected. Awaiting next steps.`
    );

    setStatus("Proposal rejected. Awaiting next steps.");
    await loadData();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Resolution
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                Approve or reject proposals
              </h2>
            </div>
            {dispute ? (
              <div className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3">
                <p className="text-sm font-semibold text-foreground">{dispute.title}</p>
                <p className="text-xs text-muted-foreground">
                  Status: {dispute.status}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active disputes awaiting resolution.
              </p>
            )}
            <div className="space-y-4">
              {proposals.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No proposals ready for resolution.
                </p>
              ) : (
                proposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    className="rounded-2xl border border-border/60 bg-white px-4 py-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {proposal.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {proposal.terms}
                        </p>
                      </div>
                      <span className="rounded-full bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
                        {proposal.status}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" onClick={() => handleApprove(proposal)}>
                        Approve & close
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(proposal)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {status ? (
              <p className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
                {status}
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60 bg-white/90 shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Notifications
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              Latest activity
            </h3>
          </div>
          <Separator />
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No notifications yet.
            </p>
          ) : (
            <div className="space-y-3">
              {notifications.map((note) => (
                <div
                  key={note.id}
                  className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-foreground">{note.title}</p>
                  <p className="text-xs text-muted-foreground">{note.body}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
