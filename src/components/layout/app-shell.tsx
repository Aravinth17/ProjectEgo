import type { ReactNode } from "react";

import Sidebar from "@/components/layout/sidebar";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-zinc-100 text-foreground">
      <div className="flex min-h-screen flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 px-6 py-10 md:px-10">
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
