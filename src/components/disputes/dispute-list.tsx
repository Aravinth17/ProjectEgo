"use client";

import { useEffect, useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { getStoredSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Dispute } from "@/lib/disputes/types";

export default function DisputeList() {
  const [disputes, setDisputes] = useState<Dispute[]>([]);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  useEffect(() => {
    const loadDisputes = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id ?? null;
      const sessionId = getStoredSessionId();

      if (!userId && !sessionId) return;

      const filterKey = userId ? "owner_id" : "session_id";
      const filterValue = userId ?? sessionId;

      const { data } = await supabase
        .from("disputes")
        .select("id,title,description,status,created_at")
        .eq(filterKey, filterValue)
        .order("created_at", { ascending: false });

      setDisputes((data as Dispute[]) ?? []);
    };

    loadDisputes();
  }, [supabase]);

  if (disputes.length === 0) {
    return (
      <Card className="border-dashed border-border/60 bg-white/70">
        <CardContent className="p-6 text-sm text-muted-foreground">
          No disputes yet. Create one to start negotiating.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {disputes.map((dispute) => (
        <Card key={dispute.id} className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {dispute.title}
              </h3>
              <span className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                {dispute.status}
              </span>
            </div>
            {dispute.description ? (
              <p className="text-sm text-muted-foreground">
                {dispute.description}
              </p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
