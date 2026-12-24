/**
 * The Personal Health Review questions, grouped by the four areas on the review
 * pages. The form, the saved record and the WhatsApp version all read this list, so
 * a question added here appears in all three. Keep the areas in step with
 * components/ReviewSections.tsx.
 */
export type IntakeQuestion = {
  id: string;
  label: string;
  /** Short name used in the saved record. */
  short: string;
  kind: "text" | "area" | "select" | "checks";
  options?: string[];
  placeholder?: string;
  hint?: string;
};

export type IntakePillar = { title: string; whatsapp: string; questions: IntakeQuestion[] };

const YES_NO = ["Yes", "No", "Not sure"];

export const INTAKE_PILLARS: IntakePillar[] = [
  {
    title: "Metabolic health",
    whatsapp: "Height, weight and waist if known, any weight change, usual meals, energy levels:",
    questions: [
      { id: "height", short: "Height", label: "Height", kind: "text", placeholder: "For example 175 cm or 5 ft 9" },
      { id: "weight", short: "Weight", label: "Weight", kind: "text", placeholder: "For example 82 kg or 12 st 13" },
      { id: "waist", short: "Waist", label: "Waist, if you can measure it", kind: "text", placeholder: "For example 94 cm or 37 in", hint: "Measure halfway between your lowest rib and the top of your hip, after breathing out." },
      { id: "weightChange", short: "Weight change, last 12 months", label: "Has your weight changed in the last 12 months?", kind: "select", options: ["No real change", "Gained", "Lost on purpose", "Lost without trying", "Not sure"] },
      { id: "bloodSugar", short: "Ever told raised blood sugar, prediabetes or diabetes", label: "Have you ever been told you have raised blood sugar, prediabetes or diabetes?", kind: "select", options: YES_NO },
      { id: "eating", short: "Eating habits", label: "What do you eat and drink on a normal day?", kind: "area", placeholder: "Usual meals, snacks, sugary drinks, takeaways." },
      { id: "energy", short: "Energy", label: "How is your energy through the day?", kind: "select", options: ["Good most days", "Dips in the afternoon", "Low most of the day", "Tired even after rest"] },
    ],
  },
  {
    title: "Cardiovascular health",
    whatsapp: "Latest blood pressure and date, family history of heart disease, stroke or diabetes, any chest pain or breathlessness when active:",
    questions: [
      { id: "exertionSymptoms", short: "CHEST PAIN, TIGHTNESS OR UNUSUAL BREATHLESSNESS WHEN ACTIVE", label: "Do you get chest pain, chest tightness or unusual breathlessness when you are active?", kind: "select", options: YES_NO },
      { id: "bloodPressure", short: "Latest blood pressure", label: "Your latest blood pressure reading, and when it was taken", kind: "text", placeholder: "For example 132/84, November, at home" },
      { id: "familyHistory", short: "Family history (parent, brother, sister or child)", label: "Has a parent, brother, sister or child had any of these?", kind: "checks", options: ["Heart attack or angina before age 60", "Heart attack or angina at 60 or over", "Stroke", "Type 2 diabetes", "High cholesterol that runs in the family", "None of these", "Not sure"] },
      { id: "riskConditions", short: "Heart risk conditions", label: "Have you ever been told you have any of these?", kind: "checks", options: ["High blood pressure", "High cholesterol", "Irregular heartbeat (atrial fibrillation)", "Kidney disease", "Heart disease or stroke", "Rheumatoid arthritis or lupus", "Migraines", "None of these"] },
      { id: "ethnicity", short: "Ethnic background", label: "Your ethnic background", kind: "text", placeholder: "Optional", hint: "The NHS heart risk score (QRISK3) uses this. You can leave it blank." },
      { id: "cigarettes", short: "Cigarettes a day", label: "If you smoke, how many a day?", kind: "text", placeholder: "Leave blank if you do not smoke" },
    ],
  },
  {
    title: "Fitness and strength",
    whatsapp: "Weekly activity and strength exercise, stamina, any falls, pain or stiffness that limits you:",
    questions: [
      { id: "activity", short: "Moderate activity a week", label: "In a normal week, how much activity do you do that makes you breathe faster?", kind: "select", options: ["Under 30 minutes", "30 to 90 minutes", "90 to 150 minutes", "More than 150 minutes"] },
      { id: "strengthDays", short: "Strength exercise", label: "How often do you do strength exercise?", kind: "select", options: ["Never", "Now and then", "Once a week", "Twice a week or more"], hint: "Weights, resistance bands, heavy gardening or body-weight exercises all count." },
      { id: "stamina", short: "Two flights of stairs", label: "Can you climb two flights of stairs without stopping?", kind: "select", options: ["Yes, easily", "Yes, but I get out of breath", "No"] },
      { id: "mobility", short: "Mobility, falls or pain", label: "Does pain, stiffness or balance limit you, or have you had a fall in the last year?", kind: "area", placeholder: "Write 'No' if not." },
      { id: "tracker", short: "Tracker data", label: "If you use a watch or tracker, what does it show?", kind: "text", placeholder: "For example resting heart rate 62, 7,000 steps a day" },
      { id: "fitnessGoal", short: "Wants to keep doing", label: "What do you most want to keep doing, or get back to?", kind: "text" },
    ],
  },
  {
    title: "Sleep and recovery",
    whatsapp: "Hours and quality of sleep, snoring or pauses in breathing, stress and mood:",
    questions: [
      { id: "sleepHours", short: "Sleep a night", label: "How many hours do you usually sleep?", kind: "select", options: ["Under 5", "5 to 6", "6 to 7", "7 to 9", "More than 9"] },
      { id: "sleepQuality", short: "Wakes refreshed", label: "Do you wake up feeling refreshed?", kind: "select", options: ["Most days", "Some days", "Rarely"] },
      { id: "sleepApnoea", short: "Sleep disorder signs", label: "Do any of these apply?", kind: "checks", options: ["I snore loudly", "Someone has noticed my breathing pause while I sleep", "I nearly fall asleep during the day, such as when reading or driving", "None of these"] },
      { id: "stress", short: "Stress", label: "How stressed have you felt over the last month?", kind: "select", options: ["Not at all", "A little", "Quite a lot", "Very"] },
      { id: "mood", short: "Low mood or loss of interest, last 2 weeks", label: "Over the last two weeks, how often have you felt down, or had little interest in things?", kind: "select", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
    ],
  },
];

export const RESULTS_QUESTION = "resultsTyped";
export const BOOKED_FOR = ["Personal Health Review", "GP appointment", "Blood tests or a programme", "Not sure"] as const;
export const REVIEW_BOOKING = BOOKED_FOR[0];

export type ReviewAnswers = Record<string, string>;

/** Keeps only known questions and valid options. Everything arrives as a string. */
export function cleanAnswers(input: unknown): ReviewAnswers {
  const out: ReviewAnswers = {};
  if (!input || typeof input !== "object") return out;
  const given = input as Record<string, unknown>;
  for (const q of INTAKE_PILLARS.flatMap((p) => p.questions)) {
    const raw = given[q.id];
    if (typeof raw !== "string" || !raw.trim()) continue;
    if (q.kind === "select") {
      if (q.options!.includes(raw)) out[q.id] = raw;
    } else if (q.kind === "checks") {
      const picked = q.options!.filter((o) => raw.split("; ").includes(o));
      if (picked.length) out[q.id] = picked.join("; ");
    } else {
      out[q.id] = raw.trim().slice(0, 1000);
    }
  }
  return out;
}

/** The four areas as plain text for the clinical record. Blank answers are shown, not hidden. */
export function answersText(answers: ReviewAnswers): string[] {
  return INTAKE_PILLARS.flatMap((p) => [
    "",
    p.title.toUpperCase(),
    ...p.questions.map((q) => `${q.short}: ${answers[q.id] || "not answered"}`),
  ]);
}
