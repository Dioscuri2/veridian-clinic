/**
 * The Personal Health Review clinical note, and the reader that turns its Part B into
 * the patient's Blueprint. The clinician writes every word: this only moves text from
 * the note into the report. Part A is clinical record only and is never read.
 */
export const STATUSES = ["Maintain and improve", "Look into further", "Needs attention", "Act soon"] as const;

type Field = { key: string; label: string; required?: boolean; status?: boolean };

export const BLUEPRINT_FIELDS: Field[] = [
  { key: "patientName", label: "Patient name", required: true },
  { key: "dob", label: "Date of birth", required: true },
  { key: "reviewDate", label: "Review date", required: true },
  { key: "clinician", label: "Clinician", required: true },
  { key: "gmc", label: "GMC number", required: true },
  { key: "summary", label: "Health in brief", required: true },
  { key: "metabolicStatus", label: "Metabolic status", required: true, status: true },
  { key: "metabolicNote", label: "Metabolic finding", required: true },
  { key: "cardioStatus", label: "Cardiovascular status", required: true, status: true },
  { key: "cardioNote", label: "Cardiovascular finding", required: true },
  { key: "fitnessStatus", label: "Fitness status", required: true, status: true },
  { key: "fitnessNote", label: "Fitness finding", required: true },
  { key: "sleepStatus", label: "Sleep status", required: true, status: true },
  { key: "sleepNote", label: "Sleep finding", required: true },
  { key: "risks", label: "Risk factors", required: true },
  { key: "results", label: "Results reviewed", required: true },
  { key: "notAssessed", label: "Could not assess", required: true },
  { key: "rec1", label: "Recommendation 1", required: true },
  { key: "rec1Why", label: "Recommendation 1 why", required: true },
  { key: "rec1When", label: "Recommendation 1 when", required: true },
  { key: "rec2", label: "Recommendation 2" },
  { key: "rec2Why", label: "Recommendation 2 why" },
  { key: "rec2When", label: "Recommendation 2 when" },
  { key: "rec3", label: "Recommendation 3" },
  { key: "rec3Why", label: "Recommendation 3 why" },
  { key: "rec3When", label: "Recommendation 3 when" },
  { key: "test1", label: "Test 1" },
  { key: "test1Why", label: "Test 1 why" },
  { key: "test1Where", label: "Test 1 where" },
  { key: "test2", label: "Test 2" },
  { key: "test2Why", label: "Test 2 why" },
  { key: "test2Where", label: "Test 2 where" },
  { key: "month1", label: "Days 1 to 30", required: true },
  { key: "month2", label: "Days 31 to 60", required: true },
  { key: "month3", label: "Days 61 to 90", required: true },
  { key: "followUp", label: "Follow-up", required: true },
  { key: "gpShared", label: "Summary to NHS GP", required: true },
];

export type Blueprint = Record<string, string>;

const PART_B = "PART B. FOR THE BLUEPRINT";

/** The blank note, with the patient's name and date of birth filled in when known. */
export function noteTemplate(prefill: Blueprint = {}): string {
  const line = (key: string) => {
    const f = BLUEPRINT_FIELDS.find((x) => x.key === key)!;
    return `${f.label}: ${prefill[key] || ""}`;
  };
  const b = (...keys: string[]) => keys.map(line);
  return [
    "PERSONAL HEALTH REVIEW: CONSULTATION NOTE",
    "",
    "PART A. CLINICAL RECORD ONLY (never copied into the Blueprint)",
    "",
    "OPENING (5 minutes)",
    "Identity, location and consent to video confirmed:",
    "What matters to the patient, and their goals:",
    "Red flags asked about (chest pain, breathlessness, stroke symptoms, weight loss, bleeding):",
    "Past history, medicines and allergies checked:",
    "",
    "FOUR AREAS (15 minutes)",
    "Metabolic history (weight, waist, blood sugar, diet, energy):",
    "Cardiovascular history (BP and date, cholesterol and date, family history, smoking):",
    "QRISK3, with the readings used, or why it was not calculated:",
    "Fitness and strength history (activity, stamina, strength, falls):",
    "Sleep and recovery history (sleep, snoring, daytime sleepiness, stress):",
    "Mood, and safety questions where indicated:",
    "",
    "PLAN AND CLOSE (10 minutes)",
    "Clinical impression:",
    "Plan agreed with the patient:",
    "Safety-netting given:",
    "",
    `${PART_B} (the patient will read this, so use plain English)`,
    `Choose one status for each area: ${STATUSES.join(" / ")}`,
    "",
    ...b("patientName", "dob", "reviewDate", "clinician", "gmc"),
    "",
    ...b("summary"),
    "",
    ...b("metabolicStatus", "metabolicNote", "cardioStatus", "cardioNote", "fitnessStatus", "fitnessNote", "sleepStatus", "sleepNote"),
    "",
    ...b("risks", "results", "notAssessed"),
    "",
    ...b("rec1", "rec1Why", "rec1When", "rec2", "rec2Why", "rec2When", "rec3", "rec3Why", "rec3When"),
    "",
    ...b("test1", "test1Why", "test1Where", "test2", "test2Why", "test2Where"),
    "",
    ...b("month1", "month2", "month3"),
    "",
    ...b("followUp", "gpShared"),
    "",
  ].join("\n");
}

/** Name and date of birth from a saved health form. */
export function prefillFromIntake(text: string): Blueprint {
  const dob = text.match(/^DOB: (\d{4})-(\d{2})-(\d{2})/m);
  return {
    patientName: text.match(/^Name: (.+)$/m)?.[1].trim() || "",
    dob: dob ? `${dob[3]}/${dob[2]}/${dob[1]}` : "",
  };
}

export type ParsedNote = { blueprint: Blueprint; problems: string[] };

/** Reads Part B. Text on the lines below a label belongs to it, up to the next label. */
export function parseNote(note: string): ParsedNote {
  const at = note.toUpperCase().indexOf(PART_B);
  if (at < 0) return { blueprint: {}, problems: [`The line "${PART_B}" is missing, so nothing was read.`] };
  const blueprint: Blueprint = {};
  const seen = new Set<string>();
  const problems: string[] = [];
  let current: string | null = null;
  for (const raw of note.slice(at).split(/\r?\n/).slice(1)) {
    const line = raw.trim();
    if (/^Choose one status for each area:/i.test(line)) continue;
    const colon = line.indexOf(":");
    const label = colon > 0 ? line.slice(0, colon).trim().toLowerCase() : "";
    const field = BLUEPRINT_FIELDS.find((f) => f.label.toLowerCase() === label);
    if (field) {
      if (seen.has(field.key)) problems.push(`"${field.label}" appears twice.`);
      seen.add(field.key);
      current = field.key;
      blueprint[current] = line.slice(colon + 1).trim();
    } else if (current && line) {
      blueprint[current] = `${blueprint[current]}\n${line}`.trim();
    }
  }
  for (const f of BLUEPRINT_FIELDS) {
    const v = blueprint[f.key];
    if (f.required && !v) problems.push(`"${f.label}" is empty.`);
    if (f.status && v) {
      const match = STATUSES.find((s) => s.toLowerCase() === v.toLowerCase());
      if (match) blueprint[f.key] = match;
      else problems.push(`"${f.label}" must be one of: ${STATUSES.join(", ")}.`);
    }
  }
  for (const [item, parts] of [["rec2", ["rec2Why", "rec2When"]], ["rec3", ["rec3Why", "rec3When"]], ["test1", ["test1Why", "test1Where"]], ["test2", ["test2Why", "test2Where"]]] as const) {
    const label = (k: string) => BLUEPRINT_FIELDS.find((f) => f.key === k)!.label;
    if (blueprint[item]) parts.forEach((k) => { if (!blueprint[k]) problems.push(`"${label(k)}" is empty.`); });
    else if (parts.some((k) => blueprint[k])) problems.push(`"${label(item)}" is empty.`);
  }
  return { blueprint, problems };
}
