import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import DisputeForm from "@/components/disputes/dispute-form";
import DisputeList from "@/components/disputes/dispute-list";
import { Button } from "@/components/ui/button";

export default function DisputesPage() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Disputes
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Initiate a dispute
          </h1>
        </div>
        <Button asChild variant="ghost">
          <Link href="/">Back to workspace</Link>
        </Button>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <DisputeForm />
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Recent disputes
          </h2>
          <DisputeList />
        </div>
      </div>
    </AppShell>
  );
}
