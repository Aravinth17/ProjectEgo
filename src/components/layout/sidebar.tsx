import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  MessageCircle,
  Scale,
  Settings,
  Sparkles,
  UserRound,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Onboarding", href: "/onboarding", icon: Sparkles },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "Disputes", href: "/disputes", icon: Scale },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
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
        <nav className="grid gap-2 md:grid-cols-1 grid-cols-2">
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
                  Calm strategist · Values clarity
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              "I&apos;ll keep the tone grounded, surface boundaries early, and
              make sure both sides feel heard."
            </p>
            <Button variant="outline" size="sm" className="w-full gap-2">
              <UserRound className="h-4 w-4" />
              View profile
            </Button>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
