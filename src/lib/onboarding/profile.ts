import { dimensions, onboardingQuestions, type Dimension } from "./questions";

export type AaeProfile = {
  archetype: string;
  tone: string;
  traits: string[];
  summary: string;
  principles: string[];
  preferences: Record<string, string>;
};

const archetypeMap: Record<Dimension, string> = {
  clarity: "Calm Strategist",
  empathy: "Warm Mediator",
  assertiveness: "Direct Advocate",
  structure: "Methodical Planner",
};

const toneMap: Record<Dimension, string> = {
  clarity: "Clear and grounded",
  empathy: "Warm and validating",
  assertiveness: "Direct and decisive",
  structure: "Structured and steady",
};

export const generateAaeProfile = (
  responses: Record<string, string>
): AaeProfile => {
  const scores = Object.fromEntries(
    dimensions.map((dimension) => [dimension, 0])
  ) as Record<Dimension, number>;

  onboardingQuestions.forEach((question) => {
    const answerId = responses[question.id];
    if (!answerId) return;
    const option = question.options.find((choice) => choice.id === answerId);
    if (!option) return;
    Object.entries(option.scores).forEach(([dimension, value]) => {
      scores[dimension as Dimension] += value ?? 0;
    });
  });

  const sorted = [...dimensions].sort((a, b) => scores[b] - scores[a]);
  const primary = sorted[0];
  const secondary = sorted[1];

  const archetype = `${archetypeMap[primary]} · ${archetypeMap[secondary]}`;
  const tone = `${toneMap[primary]} with a ${toneMap[secondary].toLowerCase()} edge`;

  const traits = [
    archetypeMap[primary].split(" ")[0],
    archetypeMap[secondary].split(" ")[0],
    primary === "empathy" ? "Compassionate" : "Balanced",
  ];

  const summary =
    "Your AAE will keep the conversation calm, surface intent early, and make sure every decision lands with clarity.";

  const principles = [
    "Reflect intent before recommending action.",
    "Name boundaries explicitly, then propose next steps.",
    "Keep documentation short, structured, and shared.",
  ];

  return {
    archetype,
    tone,
    traits,
    summary,
    principles,
    preferences: {
      primary_focus: primary,
      secondary_focus: secondary,
    },
  };
};
