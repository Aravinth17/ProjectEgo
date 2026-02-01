"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getOrCreateSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { MultipartyVote, TripOption } from "@/lib/multiparty/types";

const scenarioId = "trip-planning";

const tripOptions: TripOption[] = [
  {
    id: "beach",
    label: "Coastal reset",
    description: "3 nights on the coast with flexible activities.",
  },
  {
    id: "mountain",
    label: "Mountain cabin",
    description: "Hiking, quiet mornings, and shared meals.",
  },
  {
    id: "city",
    label: "City + conference",
    description: "2 days of sessions plus a night out in town.",
  },
];

const participants = [
  "Alex (organizer)",
  "Sam (budget focus)",
  "Jordan (prefers nature)",
  "Riley (likes structure)",
];

export default function MultipartyView() {
  const [votes, setVotes] = useState<MultipartyVote[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const loadVotes = async () => {
    const { data } = await supabase
      .from("multiparty_votes")
      .select("id,option_id,voter_id,session_id,created_at")
      .eq("scenario_id", scenarioId);

    setVotes((data as MultipartyVote[]) ?? []);
  };

  useEffect(() => {
    loadVotes();
  }, []);

  const voteCounts = tripOptions.reduce<Record<string, number>>((acc, option) => {
    acc[option.id] = votes.filter((vote) => vote.option_id === option.id).length;
    return acc;
  }, {});

  const handleVote = async (optionId: string) => {
    setStatus(null);
    const sessionId = getOrCreateSessionId();
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;

    await supabase.from("multiparty_votes").insert({
      scenario_id: scenarioId,
      option_id: optionId,
      voter_id: userId,
      session_id: sessionId,
    });

    setStatus("Vote recorded. The group can keep iterating.");
    await loadVotes();
  };

  const totalVotes = votes.length || 1;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Group dispute
              </p>
              <h2 className="text-2xl font-semibold text-foreground">
                Trip planning alignment
              </h2>
              <p className="text-sm text-muted-foreground">
                Four participants disagree on the best plan. Use votes and AAE
                summaries to converge quickly.
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3">
              <p className="text-sm font-semibold text-foreground">Participants</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {participants.map((person) => (
                  <span
                    key={person}
                    className="rounded-full border border-border/60 bg-white/70 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {person}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Voting
              </p>
              <h3 className="text-lg font-semibold text-foreground">
                Choose the preferred plan
              </h3>
            </div>
            <div className="space-y-4">
              {tripOptions.map((option) => {
                const count = voteCounts[option.id] ?? 0;
                const percent = Math.round((count / totalVotes) * 100);
                return (
                  <div
                    key={option.id}
                    className="rounded-2xl border border-border/60 bg-muted/20 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {option.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {option.description}
                        </p>
                      </div>
                      <Button size="sm" onClick={() => handleVote(option.id)}>
                        Vote
                      </Button>
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{count} votes</span>
                        <span>{percent}%</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-foreground transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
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
              AAE summary
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              Converging insights
            </h3>
          </div>
          <Separator />
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              - Alex wants clear logistics and equal cost sharing.
            </p>
            <p>
              - Sam prioritizes budget transparency.
            </p>
            <p>
              - Jordan wants nature and recovery time.
            </p>
            <p>
              - Riley wants a structured itinerary.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
            Suggested compromise: book the mountain cabin with a shared cost cap
            and two flexible afternoons.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
