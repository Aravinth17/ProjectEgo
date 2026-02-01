import Link from "next/link";

import AuthForm from "@/components/auth/auth-form";
import { Button } from "@/components/ui/button";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 px-6 py-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Project Ego
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Sign in to your negotiation workspace
            </h1>
          </div>
          <Button asChild variant="ghost" className="text-sm">
            <Link href="/">Back home</Link>
          </Button>
        </header>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6 rounded-3xl border border-border/60 bg-white/80 p-8 shadow-sm">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                Make conflict feel collaborative
              </h2>
              <p className="text-sm text-muted-foreground">
                Your AAE (Autonomous Alignment Engine) sits beside every
                conversation, nudging disputes toward clarity without losing the
                human voice.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-muted-foreground">
              <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                "Help me translate what I want to say without escalating this."
              </div>
              <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                "Keep us aligned on the plan and log each decision."
              </div>
              <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                "Surface my boundaries before this gets tense."
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <AuthForm />
          </div>
        </div>
      </div>
    </div>
  );
}
