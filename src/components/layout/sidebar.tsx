"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { loadLocalProfile, getStoredSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  CheckCircle2,
  Home,
  Handshake,
  MessageCircle,
  Scale,
  Settings,
  Sparkles,
  UserRound,
  Users,
  Workflow,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Onboarding", href: "/onboarding", icon: Sparkles },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "Disputes", href: "/disputes", icon: Scale },
  { label: "Protocol", href: "/protocol", icon: Workflow },
  { label: "Negotiation", href: "/negotiation", icon: Handshake },
  { label: "Resolution", href: "/resolution", icon: CheckCircle2 },
  { label: "Multi-party", href: "/multiparty", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings },
];

type SidebarProfile = {
  archetype: string;
  summary: string;
  traits: string[];
};

const fallbackProfile: SidebarProfile = {
  archetype: "Calm Strategist · Warm Mediator",
  summary:
    "I’ll keep the tone grounded, surface boundaries early, and make sure both sides feel heard.",
  traits: ["Calm", "Grounded", "Empathetic"],
};

export default function Sidebar() {
  const [profile, setProfile] = useState<SidebarProfile>(fallbackProfile);
  const [hasProfile, setHasProfile] = useState(false);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  useEffect(() => {
    const localProfile = loadLocalProfile();
    if (localProfile) {
      setProfile({
        archetype: localProfile.archetype,
        summary: localProfile.summary,
        traits: localProfile.traits,
      });
      setHasProfile(true);
    }

    const loadProfile = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id ?? null;
      const sessionId = getStoredSessionId();

      if (!userId && !sessionId) return;

      let query = supabase.from("aae_profiles").select("archetype,summary,traits");

      query = userId
        ? query.eq("user_id", userId)
        : query.eq("session_id", sessionId);

      const { data } = await query.maybeSingle();

      if (data?.archetype) {
        setProfile({
          archetype: data.archetype,
          summary: data.summary ?? fallbackProfile.summary,
          traits: data.traits ?? fallbackProfile.traits,
        });
        setHasProfile(true);
      }
    };

    loadProfile();
  }, [supabase]);

  return (
    <aside className="w-full border-b border-border/60 bg-white/80 px-6 py-6 backdrop-blur md:w-72 md:border-b-0 md:border-r">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Project
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Ego Workspace
            </h1>
          </div>
          <Button asChild size="sm" variant="ghost">
            <Link href="/auth">Sign in</Link>
          </Button>
        </div>
        <Button className="w-full" size="lg">
          Start a new dispute
        </Button>
        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.label}
                asChild
                variant="ghost"
                className="h-11 justify-start gap-2 text-sm"
              >
                <Link href={item.href}>
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>
        <Separator />
        <Card className="border-border/60 bg-muted/40">
          <CardContent className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                AAE
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Your AAE</p>
                <p className="text-xs text-muted-foreground">
                  {profile.archetype}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{profile.summary}</p>
            <div className="flex flex-wrap gap-2">
              {profile.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-border/60 bg-white/70 px-2 py-1 text-[0.65rem] text-muted-foreground"
                >
                  {trait}
                </span>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full gap-2">
              <UserRound className="h-4 w-4" />
              {hasProfile ? "View profile" : "Build profile"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
