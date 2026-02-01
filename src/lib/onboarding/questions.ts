export const dimensions = [
  "clarity",
  "empathy",
  "assertiveness",
  "structure",
] as const;

export type Dimension = (typeof dimensions)[number];

export type OnboardingOption = {
  id: string;
  label: string;
  scores: Partial<Record<Dimension, number>>;
};

export type OnboardingQuestion = {
  id: string;
  prompt: string;
  description?: string;
  options: OnboardingOption[];
};

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: "conflict-temperature",
    prompt: "When conflict starts, what helps you stay steady?",
    options: [
      {
        id: "grounding",
        label: "Grounding the facts so emotions have a container.",
        scores: { structure: 2, clarity: 1 },
      },
      {
        id: "empathy",
        label: "Naming the feelings first so everyone feels seen.",
        scores: { empathy: 2, clarity: 1 },
      },
      {
        id: "direct",
        label: "Saying what I need clearly before tension builds.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
  {
    id: "decision-style",
    prompt: "How do you prefer decisions to be made?",
    options: [
      {
        id: "consensus",
        label: "Consensus with everyone feeling aligned.",
        scores: { empathy: 2, structure: 1 },
      },
      {
        id: "clear-owner",
        label: "A clear owner decides after input.",
        scores: { structure: 2, assertiveness: 1 },
      },
      {
        id: "fast",
        label: "Fast, decisive, and adjust later.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
  {
    id: "message-tone",
    prompt: "What tone do you want your AAE to keep for you?",
    options: [
      {
        id: "calm",
        label: "Calm and measured.",
        scores: { clarity: 2, structure: 1 },
      },
      {
        id: "warm",
        label: "Warm and validating.",
        scores: { empathy: 2 },
      },
      {
        id: "direct",
        label: "Direct and to the point.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
  {
    id: "feedback",
    prompt: "How should your AAE deliver feedback?",
    options: [
      {
        id: "soft",
        label: "Softened with context and care.",
        scores: { empathy: 2 },
      },
      {
        id: "balanced",
        label: "Balanced between care and clarity.",
        scores: { clarity: 2, empathy: 1 },
      },
      {
        id: "direct",
        label: "Directly, even if it is uncomfortable.",
        scores: { assertiveness: 2 },
      },
    ],
  },
  {
    id: "boundaries",
    prompt: "What boundary matters most to you in disputes?",
    options: [
      {
        id: "time",
        label: "Keeping timelines explicit.",
        scores: { structure: 2 },
      },
      {
        id: "tone",
        label: "Keeping language respectful.",
        scores: { empathy: 2 },
      },
      {
        id: "ownership",
        label: "Keeping ownership and accountability clear.",
        scores: { assertiveness: 2, structure: 1 },
      },
    ],
  },
  {
    id: "conflict-goal",
    prompt: "What do you want to get out of conflict?",
    options: [
      {
        id: "alignment",
        label: "Shared understanding and alignment.",
        scores: { empathy: 2, clarity: 1 },
      },
      {
        id: "resolution",
        label: "A clean resolution with action steps.",
        scores: { structure: 2, clarity: 1 },
      },
      {
        id: "fairness",
        label: "Fair outcomes even if I need to push.",
        scores: { assertiveness: 2 },
      },
    ],
  },
  {
    id: "communication",
    prompt: "Which style feels most like you?",
    options: [
      {
        id: "story",
        label: "I explain context and story first.",
        scores: { empathy: 1, clarity: 1 },
      },
      {
        id: "bullet",
        label: "I prefer concise bullet points.",
        scores: { clarity: 2, structure: 1 },
      },
      {
        id: "impact",
        label: "I lead with impact and what I need.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
  {
    id: "trigger",
    prompt: "What tends to trigger you in disputes?",
    options: [
      {
        id: "ambiguity",
        label: "Ambiguity or moving targets.",
        scores: { clarity: 2, structure: 1 },
      },
      {
        id: "dismissal",
        label: "Feeling dismissed or unheard.",
        scores: { empathy: 2 },
      },
      {
        id: "delay",
        label: "Slow follow-through or hedging.",
        scores: { assertiveness: 2 },
      },
    ],
  },
  {
    id: "recovery",
    prompt: "When tension spikes, what resets you?",
    options: [
      {
        id: "pause",
        label: "A pause with clear next steps.",
        scores: { structure: 2 },
      },
      {
        id: "validation",
        label: "Acknowledging each person's perspective.",
        scores: { empathy: 2, clarity: 1 },
      },
      {
        id: "direct",
        label: "Naming the issue and moving forward.",
        scores: { assertiveness: 2 },
      },
    ],
  },
  {
    id: "pace",
    prompt: "Your preferred pace is...",
    options: [
      {
        id: "steady",
        label: "Steady and deliberate.",
        scores: { structure: 2 },
      },
      {
        id: "adaptive",
        label: "Adaptive, depending on energy.",
        scores: { empathy: 2 },
      },
      {
        id: "fast",
        label: "Fast, with quick iteration.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
  {
    id: "support-style",
    prompt: "What support do you want from your AAE?",
    options: [
      {
        id: "mirror",
        label: "Mirror my intent so I feel understood.",
        scores: { empathy: 2 },
      },
      {
        id: "reframe",
        label: "Reframe into clear, neutral language.",
        scores: { clarity: 2 },
      },
      {
        id: "push",
        label: "Push me to be direct when needed.",
        scores: { assertiveness: 2 },
      },
    ],
  },
  {
    id: "documentation",
    prompt: "How should your AAE document decisions?",
    options: [
      {
        id: "structured",
        label: "Structured summaries with owners and dates.",
        scores: { structure: 2, clarity: 1 },
      },
      {
        id: "narrative",
        label: "Narrative highlights with emotional context.",
        scores: { empathy: 2 },
      },
      {
        id: "decisive",
        label: "Short, direct bullet outcomes.",
        scores: { assertiveness: 2, clarity: 1 },
      },
    ],
  },
];
