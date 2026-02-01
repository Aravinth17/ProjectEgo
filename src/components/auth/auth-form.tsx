"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const modes = {
  signIn: {
    title: "Welcome back",
    description: "Sign in to continue the Ego conversation.",
    action: "Sign in",
    switchLabel: "Need an account?",
    switchAction: "Create one",
  },
  signUp: {
    title: "Create your Ego",
    description: "Set up your account to start resolving disputes.",
    action: "Create account",
    switchLabel: "Already have an account?",
    switchAction: "Sign in",
  },
} as const;

type AuthMode = keyof typeof modes;

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const content = modes[mode];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      if (mode === "signIn") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setMessage("Signed in. Redirecting you to your workspace...");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
          },
        });
        if (error) throw error;
        setMessage("Check your email to confirm your account.");
      }
    } catch (error) {
      const err = error as Error;
      setMessage(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuth = async () => {
    setIsLoading(true);
    setMessage(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
    if (error) {
      setMessage(error.message);
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border border-border/60 shadow-sm">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          {content.title}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {content.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@projectego.ai"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === "signIn" ? "current-password" : "new-password"}
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading ? "Working..." : content.action}
          </Button>
        </form>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <Separator className="flex-1" />
            or continue with
            <Separator className="flex-1" />
          </div>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleOAuth}
            disabled={isLoading}
          >
            Continue with Google
          </Button>
        </div>
        {message ? (
          <p className="rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            {message}
          </p>
        ) : null}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>{content.switchLabel}</span>
          <button
            type="button"
            className="font-medium text-foreground hover:underline"
            onClick={() => setMode(mode === "signIn" ? "signUp" : "signIn")}
          >
            {content.switchAction}
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
