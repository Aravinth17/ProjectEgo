import Link from "next/link";

import AppShell from "@/components/layout/app-shell";
import ProtocolView from "@/components/protocol/protocol-view";
import { Button } from "@/components/ui/button";

export default function ProtocolPage() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            AAE protocol
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Consent & handshake
          </h1>
        </div>
        <Button asChild variant="ghost">
          <Link href="/">Back to workspace</Link>
        </Button>
      </div>
      <ProtocolView />
    </AppShell>
  );
}
