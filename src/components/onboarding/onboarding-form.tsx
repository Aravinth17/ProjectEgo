"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { generateAaeProfile, type AaeProfile } from "@/lib/onboarding/profile";
import { onboardingQuestions } from "@/lib/onboarding/questions";
import {
  getOrCreateSessionId,
  saveLocalProfile,
} from "@/lib/onboarding/session";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function OnboardingForm() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [profile, setProfile] = useState<AaeProfile | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const answeredCount = Object.keys(answers).length;
  const totalCount = onboardingQuestions.length;
  const progress = Math.round((answeredCount / totalCount) * 100);
  const isComplete = answeredCount === totalCount;

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setStatus(null);

    try {
      const generated = generateAaeProfile(answers);
      setProfile(generated);
      saveLocalProfile(generated);

      const sessionId = getOrCreateSessionId();
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id ?? null;

      await supabase.from("onboarding_responses").insert({
        user_id: userId,
        session_id: sessionId,
        responses: answers,
      });

      await supabase.from("aae_profiles").upsert({
        user_id: userId,
        session_id: sessionId,
        archetype: generated.archetype,
        tone: generated.tone,
        traits: generated.traits,
        summary: generated.summary,
        principles: generated.principles,
        preferences: generated.preferences,
      });

      setStatus("AAE profile created. You can now open the workspace.");
    } catch (error) {
      const err = error as Error;
      setStatus(err.message || "Unable to save yet. Your profile is still ready.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="border-border/60 bg-white/90 shadow-sm">
        <CardContent className="space-y-6 p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Onboarding
            </p>
            <h2 className="text-2xl font-semibold text-foreground">
              Build your AAE personality
            </h2>
            <p className="text-sm text-muted-foreground">
              Answer a few questions so your AAE can match your tone, pace, and
              boundaries.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {answeredCount} of {totalCount} answered
              </span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-foreground transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {onboardingQuestions.map((question, index) => (
          <Card
            key={question.id}
            className="border-border/60 bg-white/90 shadow-sm"
          >
            <CardContent className="space-y-4 p-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Question {index + 1}
                </p>
                <h3 className="text-lg font-semibold text-foreground">
                  {question.prompt}
                </h3>
              </div>
              <div className="grid gap-3">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.id;
                  return (
                    <Button
                      key={option.id}
                      type="button"
                      variant={selected ? "default" : "outline"}
                      className="h-auto justify-start whitespace-normal text-left"
                      onClick={() => handleSelect(question.id, option.id)}
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Your answers stay private and are only used to personalize your AAE.
        </p>
        <Button
          size="lg"
          onClick={handleSubmit}
          disabled={!isComplete || isSubmitting}
        >
          {isSubmitting ? "Generating..." : "Generate AAE profile"}
        </Button>
      </div>

      {status ? (
        <p className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          {status}
        </p>
      ) : null}

      {profile ? (
        <Card className="border-border/60 bg-white/90 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Your AAE profile
              </p>
              <h3 className="text-xl font-semibold text-foreground">
                {profile.archetype}
              </h3>
              <p className="text-sm text-muted-foreground">{profile.tone}</p>
            </div>
            <p className="text-sm text-muted-foreground">{profile.summary}</p>
            <div className="flex flex-wrap gap-2">
              {profile.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
                >
                  {trait}
                </span>
              ))}
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {profile.principles.map((principle) => (
                <li key={principle}>• {principle}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
