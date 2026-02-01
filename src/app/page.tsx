import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const messages = [
  {
    sender: "You",
    text: "I need help explaining why I felt blindsided by the timeline change.",
  },
  {
    sender: "Your AAE",
    text: "Let’s name the impact first, then ask for the context. Want a calm opener?",
  },
  {
    sender: "You",
    text: "Yes—something that keeps us aligned on the release date.",
  },
];

export default function Home() {
  return (
    <AppShell>
      <section className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Welcome back
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Claude-style alignment, tailored to every dispute.
        </h2>
        <p className="text-base text-muted-foreground">
          Project Ego keeps your negotiations calm, clear, and documented. Bring
          in your AAE to clarify intent, gather consent, and propose next steps
          without losing the human signal.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">Resume conversation</Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/auth">Connect account</Link>
          </Button>
        </div>
      </section>
      <Separator />
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-6 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Live thread
                </p>
                <h3 className="text-lg font-semibold text-foreground">
                  Product roadmap dispute
                </h3>
              </div>
              <Button variant="ghost" size="sm">
                View log
              </Button>
            </div>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.text}
                  className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3 text-sm text-foreground"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {message.sender}
                  </p>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-white px-4 py-3 text-sm text-muted-foreground">
              Draft your next message here…
            </div>
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card className="border-border/60 bg-white/90 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Today&apos;s negotiation pulse
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Consensus risk: low</p>
                <p>Emotional temperature: steady</p>
                <p>Next milestone: alignment on scope changes</p>
              </div>
              <Button variant="outline" className="w-full">
                Generate next proposal
              </Button>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-gradient-to-br from-white via-zinc-50 to-zinc-100 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Ready for onboarding?
              </h3>
              <p className="text-sm text-muted-foreground">
                We&apos;ll ask 12 short questions to build your AAE profile and set
                boundaries for how it supports you.
              </p>
              <Button asChild className="w-full">
                <Link href="/onboarding">Start onboarding</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </AppShell>
  );
}
