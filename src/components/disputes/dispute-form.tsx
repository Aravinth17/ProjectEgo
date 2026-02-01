"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getOrCreateSessionId } from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const boundaryOptions = [
  "Stay respectful",
  "Keep timelines explicit",
  "Avoid surprises",
  "Document decisions",
  "Pause when tense",
];

const preferenceOptions = [
  "Short summaries",
  "Actionable next steps",
  "Neutral tone",
  "AAE prompts for consent",
  "Follow-up reminders",
];

type DisputeFormProps = {
  onCreated?: () => void;
};

export default function DisputeForm({ onCreated }: DisputeFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [participants, setParticipants] = useState("");
  const [boundaries, setBoundaries] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const toggleItem = (
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const sessionId = getOrCreateSessionId();
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id ?? null;

      const participantList = participants
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      await supabase.from("disputes").insert({
        title,
        description,
        boundaries,
        preferences,
        participants: participantList,
        status: "draft",
        owner_id: userId,
        session_id: sessionId,
      });

      setStatus("Dispute created. You can now invite participants.");
      setTitle("");
      setDescription("");
      setParticipants("");
      setBoundaries([]);
      setPreferences([]);
      onCreated?.();
    } catch (error) {
      const err = error as Error;
      setStatus(err.message || "Unable to save the dispute yet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-border/60 bg-white/90 shadow-sm">
      <CardContent className="space-y-6 p-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">
            Start a new dispute
          </h2>
          <p className="text-sm text-muted-foreground">
            Capture the core issue, participants, and boundaries before you invite
            anyone.
          </p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" htmlFor="title">
              Dispute title
            </label>
            <Input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Roadmap timeline alignment"
              required
            />
          </div>
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="description"
            >
              Summary
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Explain the tension and what you want to resolve."
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="participants"
            >
              Participants
            </label>
            <Input
              id="participants"
              value={participants}
              onChange={(event) => setParticipants(event.target.value)}
              placeholder="alex@company.com, sam@company.com"
            />
            <p className="text-xs text-muted-foreground">
              Separate emails with commas.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Boundaries</p>
            <div className="flex flex-wrap gap-2">
              {boundaryOptions.map((option) => (
                <Button
                  key={option}
                  type="button"
                  variant={boundaries.includes(option) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleItem(option, boundaries, setBoundaries)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Preferences</p>
            <div className="flex flex-wrap gap-2">
              {preferenceOptions.map((option) => (
                <Button
                  key={option}
                  type="button"
                  variant={preferences.includes(option) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleItem(option, preferences, setPreferences)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Create dispute"}
          </Button>
        </form>
        {status ? (
          <p className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            {status}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
