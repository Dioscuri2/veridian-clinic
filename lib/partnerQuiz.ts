/**
 * Questionnaire result for partner members: areas worth raising with the GP.
 * It never shows a metabolic age, a year gap or a risk band. Ten lifestyle
 * answers cannot support an age, and a poor set gave a 52-year-old "83".
 */
export type QuizScores = Partial<Record<"waist" | "energy" | "sleep" | "stress" | "activity" | "diet" | "gut", number>>;

const AREAS: { key: keyof QuizScores; title: string; body: string }[] = [
  { key: "waist", title: "Waist measurement", body: "Your waist compared with your height is one of the simplest guides to heart and metabolic health." },
  { key: "sleep", title: "Sleep", body: "How long and how well you sleep affects your energy, appetite and recovery." },
  { key: "stress", title: "Stress", body: "Long spells of stress can affect sleep, eating habits and blood pressure." },
  { key: "energy", title: "Energy through the day", body: "Regular dips in energy have many possible causes, and most are worth a conversation." },
  { key: "activity", title: "Activity and strength", body: "Regular movement and strength work support your heart, balance and independence." },
  { key: "diet", title: "Everyday eating", body: "Small, steady changes to what you eat most days tend to matter more than short diets." },
  { key: "gut", title: "Digestion", body: "Ongoing digestive symptoms are worth describing to a GP, especially if they are new or changing." },
];

/** Up to three areas, highest score first. Empty when no answer stood out. */
export const areasToDiscuss = (scores: QuizScores) =>
  AREAS.filter((a) => (scores[a.key] ?? 0) > 0)
    .sort((a, b) => (scores[b.key] ?? 0) - (scores[a.key] ?? 0))
    .slice(0, 3);
