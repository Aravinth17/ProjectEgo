import Link from "next/link";

import OnboardingForm from "@/components/onboarding/onboarding-form";
import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";

export default function OnboardingPage() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            AAE onboarding
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Set your negotiation preferences
          </h1>
        </div>
        <Button asChild variant="ghost">
          <Link href="/">Back to workspace</Link>
        </Button>
      </div>
      <OnboardingForm />
    </AppShell>
  );
}
