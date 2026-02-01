import { generateAaeProfile } from "@/lib/onboarding/profile";
import { onboardingQuestions } from "@/lib/onboarding/questions";

describe("generateAaeProfile", () => {
  it("builds a profile from responses", () => {
    const responses = Object.fromEntries(
      onboardingQuestions.map((question) => [question.id, question.options[0].id])
    );

    const profile = generateAaeProfile(responses);

    expect(profile.archetype).toContain("·");
    expect(profile.traits.length).toBeGreaterThan(0);
    expect(profile.summary).toMatch(/AAE/i);
  });
});
