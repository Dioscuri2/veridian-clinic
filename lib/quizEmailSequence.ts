import { bookUrl, TOTAL } from "@/data/panels";
import type { Partner } from "@/data/partners";
import { areasToDiscuss, type QuizScores } from "@/lib/partnerQuiz";
import { decryptRecord, encryptRecord, r } from "@/lib/intakeStore";
/**
 * Email sequence for metabolic quiz leads (both quiz-gate and scorecard paths).
 * Emails 1 and 2 go to Brevo at sign-up. Brevo refuses a scheduledAt more than
 * 3 days ahead (400 invalid_parameter), which silently killed emails 3-5 until
 * Dec 2026, so those wait in an encrypted Upstash queue and the daily
 * nurture-drip cron hands each one to Brevo once it is inside that window.
 *
 * Sequence:
 *   Email 1, immediate  (scorecard + free guide link + band CTA)
 *   Email 2, Day 2      (curiosity: 3 tests your GP never ordered)
 *   Email 3, Day 4      (cardiovascular urgency: what cholesterol misses)
 *   Email 4, Day 7      (which blood test suits your quiz result)
 *   Email 5, Day 12     (FOMO close: quiz rate expiry)
 */

const BREVO_BASE = "https://api.brevo.com/v3";
const FROM = { name: "Dr Tosin Taiwo | Veridian Clinic", email: "support@veridianclinic.com" };
const SITE = "https://veridianclinic.com";

// ─── HTML helpers ─────────────────────────────────────────────────────────────

function wrap(preheader: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>Veridian Clinic</title>
<style>
  @media screen and (max-width:600px){
    .ew{padding:0 !important}
    .eb{padding:32px 24px !important}
    .ef{padding:20px 24px !important}
    .btn-full{display:block !important;text-align:center !important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:#ede8df;-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;color:#ede8df;">${preheader}&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;</div>
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ede8df;">
<tr><td align="center" style="padding:32px 16px;" class="ew">
  <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">
    <tr><td bgcolor="#2c2a26" style="padding:28px 48px;text-align:center;">
      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:4px;color:#c8a84b;text-transform:uppercase;">VERIDIAN CLINIC</p>
      <p style="margin:7px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:rgba(246,241,232,.4);letter-spacing:2px;text-transform:uppercase;">Metabolic &amp; Longevity Medicine</p>
    </td></tr>
    <tr><td bgcolor="#c8a84b" style="height:2px;line-height:2px;font-size:2px;">&nbsp;</td></tr>
    <tr><td bgcolor="#ffffff" style="padding:44px 48px;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#2c2a26;line-height:1.9;" class="eb">
      ${body}
    </td></tr>
    <tr><td bgcolor="#f6f1e8" style="padding:24px 48px;border-top:1px solid rgba(0,0,0,.07);" class="ef">
      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#8a8278;line-height:1.9;text-align:center;">
        Dr Tosin Taiwo &nbsp;·&nbsp; Veridian Clinic &nbsp;·&nbsp; Olympus Premium Health Ltd<br>
        82A James Carter Road, Mildenhall, Suffolk IP28 7DE<br>
        <a href="{{unsubscribe}}" style="color:#8a8278;text-decoration:underline;">Unsubscribe</a>
        &nbsp;&nbsp;·&nbsp;&nbsp;
        <a href="${SITE}/privacy" style="color:#8a8278;text-decoration:underline;">Privacy Policy</a>
      </p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

function btn(label: string, url: string, bg = "#2c2a26", fg = "#f6f1e8"): string {
  return `<table cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 8px;">
    <tr><td bgcolor="${bg}" style="border-radius:2px;">
      <a href="${url}" class="btn-full" style="display:inline-block;padding:15px 36px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:${fg};text-decoration:none;letter-spacing:.5px;">${label}</a>
    </td></tr>
  </table>`;
}

function rule(): string {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0;">
    <tr><td bgcolor="#c8a84b" style="height:1px;line-height:1px;font-size:1px;">&nbsp;</td></tr>
  </table>`;
}

function h2(text: string): string {
  return `<p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:normal;color:#2c2a26;line-height:1.35;">${text}</p>`;
}

function lbl(text: string): string {
  return `<p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:3px;color:#c8a84b;text-transform:uppercase;">${text}</p>`;
}

function p(text: string): string {
  return `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#5a534a;line-height:1.9;">${text}</p>`;
}

function callout(headline: string, body: string): string {
  return `<table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 20px;border-left:3px solid #c8a84b;">
    <tr><td style="padding:14px 20px;background:#f6f1e8;">
      <p style="margin:0 0 5px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;color:#c8a84b;text-transform:uppercase;">${headline}</p>
      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#5a534a;line-height:1.85;">${body}</p>
    </td></tr>
  </table>`;
}

const QUIZ_RATE = "The standard price is £127. Because you completed the questionnaire, it is £97 with the code QUIZRATE at the payment step.";

// ─── Email 1, immediate: the areas to discuss. Never a metabolic age or a risk band ─

function buildEmail1(firstName: string, scores: QuizScores, partner?: Partner): { subject: string; html: string } {
  const areas = areasToDiscuss(scores);
  const offer = partner
    ? `${p(`If you would like to talk them through, ${partner.clubName} members can book a 30-minute video review with a GP for £${partner.ratePence / 100}. You can also take these points to your usual GP.`)}
    ${btn("See the member review →", `${SITE}/${partner.slug}?utm_medium=email`)}`
    : `${p(`If you would like to talk them through, you can book a Personal Health Review: a 30-minute video consultation with a GP and a written plan. ${QUIZ_RATE} You can also take these points to your usual GP.`)}
    ${btn("See what the review includes →", `${SITE}/discovery-call`)}
    ${p(`<a href="${bookUrl("discovery", "questionnaire-email")}" style="color:#2c2a26;">Book your review</a>`)}`;
  const body = `
    ${h2(`Hi ${firstName || "there"}. Here is your questionnaire result.`)}
    ${rule()}
    ${p(areas.length
      ? "These areas come from your own answers. They are a starting point for a conversation, not a diagnosis or a measure of risk."
      : "Your answers did not point to a particular area. A short questionnaire cannot rule anything out, so speak to your GP if something is bothering you.")}
    ${areas.map((a) => callout(a.title, a.body)).join("")}
    ${offer}
    ${p("Call 999 if you have chest pain, breathlessness at rest, sudden face or arm weakness, or slurred speech. If you need help today and it is not an emergency, contact your GP surgery or NHS 111.")}
    ${p("<strong>Dr Tosin Taiwo</strong>")}
  `;
  return { subject: "Your Veridian questionnaire result", html: wrap("The areas worth talking through with a GP", body) };
}

// ─── Email 2, day 2: three blood tests worth understanding ───────────────────

function buildEmail2(firstName: string): { subject: string; html: string } {
  const body = `
    ${h2(`${firstName ? firstName + ", three" : "Three"} blood tests worth understanding.`)}
    ${rule()}
    ${p("The NHS Health Check looks at blood pressure, cholesterol and diabetes risk, and it is worth having. These three tests are not usually part of it. Whether any of them would help depends on your own history.")}
    ${callout("Fasting insulin", "Shows how much insulin your body needs to keep blood sugar steady. It can add detail when blood sugar is normal but other risk factors are present. It does not diagnose diabetes on its own.")}
    ${callout("ApoB", "Counts the cholesterol-carrying particles linked to heart disease. It can be useful when standard cholesterol results are hard to interpret, for example with raised triglycerides.")}
    ${callout("Lipoprotein(a)", "Largely inherited, so most people only need it measured once. A raised level adds to heart and circulation risk and may change the advice you are given.")}
    ${p("You may not need any of these. If you are unsure, ask your GP, or talk it through with us first.")}
    ${btn("Read about our blood tests →", `${SITE}/blood-tests`)}
    ${p("<strong>Dr Tosin Taiwo</strong>")}
  `;
  return { subject: "Three blood tests worth understanding", html: wrap("What they show, and who they may help.", body) };
}

// ─── Email 3, day 4: what the Personal Health Review covers ──────────────────

function buildEmail3(firstName: string): { subject: string; html: string } {
  const body = `
    ${h2(`${firstName ? firstName + ", what" : "What"} happens in a Personal Health Review.`)}
    ${rule()}
    ${p("Before we meet, you complete a health questionnaire and share any blood results you already have. We then spend 30 minutes on video going through your metabolic health, heart health, fitness and strength, and sleep and recovery.")}
    ${p("Within 24 hours you receive your Personal Health Blueprint: your risk factors in plain English, your priorities, and a 90-day plan.")}
    ${p("New blood tests are not included, and you may not need any. If a test could change what you do next, I will explain why and what it costs in total.")}
    ${p(QUIZ_RATE)}
    ${btn("See what is included →", `${SITE}/discovery-call`)}
    ${p("<strong>Dr Tosin Taiwo</strong>")}
  `;
  return { subject: "What happens in a Personal Health Review", html: wrap("30 minutes with a GP and a written plan.", body) };
}

// ─── Email 4, day 7: how to choose a blood test, if you need one ─────────────

function buildEmail4(firstName: string): { subject: string; html: string } {
  const row = (name: string, about: string, slug: string, path: string) =>
    callout(name, `${about}<br><strong style="color:#2c2a26;">${TOTAL[slug]} in total</strong>, including the clinic blood draw. <a href="${SITE}${path}" style="color:#2c2a26;">Details</a>`);
  const body = `
    ${h2(`${firstName ? firstName + ", do" : "Do"} you need a blood test?`)}
    ${rule()}
    ${p("Often the answer is no, or that your NHS GP can arrange it. A questionnaire cannot tell you which test you need, so please do not choose one from your answers alone. If you already know what you want to look into, these are the panels people ask about most.")}
    ${row("Weight & Metabolism Panel", "Blood sugar, insulin and related markers.", "metabolic-weight", "/blood-tests/metabolic-weight")}
    ${row("Cardiovascular Risk Panel", "Cholesterol in more detail, with ApoB and lipoprotein(a).", "cardiovascular-risk", "/blood-tests/cardiovascular-risk")}
    ${row("Energy & Fatigue Panel", "Thyroid, iron, vitamins and other common causes of tiredness.", "fatigue-energy", "/blood-tests/fatigue-energy")}
    ${p("Every panel needs blood taken from a vein at a Randox clinic, and you may need to travel. Each includes a written GP interpretation and a 15-minute results consultation.")}
    ${p(`Not sure? A Personal Health Review is a sensible place to start. ${QUIZ_RATE}`)}
    ${btn("See what the review includes →", `${SITE}/discovery-call`)}
    ${p("<strong>Dr Tosin Taiwo</strong>")}
  `;
  return { subject: "Do you need a blood test?", html: wrap("How to decide, and what each one costs in total.", body) };
}

// ─── Email 5, day 12: last email ─────────────────────────────────────────────

function buildEmail5(firstName: string): { subject: string; html: string } {
  const body = `
    ${h2(`${firstName ? firstName + ", this" : "This"} is the last email in this series.`)}
    ${rule()}
    ${p("If your questionnaire raised something you would like to talk through, a Personal Health Review is there when you want it. There is no deadline.")}
    ${p(QUIZ_RATE)}
    ${btn("Book your review →", bookUrl("discovery", "questionnaire-email"))}
    ${p("If you would rather speak to your usual GP, that is a good choice too. Take the areas from your result with you.")}
    ${p("<strong>Dr Tosin Taiwo</strong>")}
  `;
  return { subject: "If you would like to talk it through", html: wrap("No deadline, and no obligation.", body) };
}

// ─── Brevo send helper ────────────────────────────────────────────────────────

async function sendEmail(
  apiKey: string,
  to: { email: string; name: string },
  subject: string,
  html: string,
  scheduledAt?: string
): Promise<boolean> {
  const payload: Record<string, unknown> = {
    to: [to],
    sender: FROM,
    subject,
    htmlContent: html,
    tags: ["quiz-nurture"],
  };
  if (scheduledAt) payload.scheduledAt = scheduledAt;
  const res = await fetch(`${BREVO_BASE}/smtp/email`, {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.text().catch(() => "");
    console.error(`[quizEmailSequence] Brevo send failed (${res.status}):`, err);
  }
  return res.ok;
}

function daysFromNow(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString();
}

// ─── Public API ───────────────────────────────────────────────────────────────

// ─── Queue for emails 3-5 ────────────────────────────────────────────────────

const QUEUE_KEY = "veridian:quiz-queue";
const DAY_MS = 86_400_000;
// The cron runs once a day, so hand over everything due before the run after
// next. Must stay under Brevo's 3-day scheduledAt limit.
const HANDOFF_WINDOW_MS = 2.5 * DAY_MS;
// An email this late is no longer worth sending, so it is dropped rather than sent out of order.
const STALE_MS = 3 * DAY_MS;

type QueuedStep = 3 | 4 | 5;

interface QueuedQuizEmail {
  email: string;
  firstName: string;
  step: QueuedStep;
  dueAt: string; // ISO
}

const QUEUED_DELAYS: Record<QueuedStep, number> = { 3: 4, 4: 7, 5: 12 };

function buildQueued(q: QueuedQuizEmail): { subject: string; html: string } {
  if (q.step === 3) return buildEmail3(q.firstName);
  if (q.step === 4) return buildEmail4(q.firstName);
  return buildEmail5(q.firstName);
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Send email 1 (the result), then, if withFollowUps, schedule email 2 in Brevo and queue emails 3-5.
 * Brevo errors are logged, never thrown. Throws only if the queue write fails,
 * so the caller's Discord alert fires for a lead who would miss emails 3-5.
 */
export async function scheduleQuizSequence(
  email: string,
  firstName: string,
  withFollowUps = true,
  partner?: Partner,
  scores: QuizScores = {}
): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY || "";
  if (!apiKey) return;

  const to = { email, name: firstName || email };
  const e1 = buildEmail1(firstName, scores, partner);
  // Email 1 is the result itself; emails 2-5 are marketing and need their own consent.
  if (!withFollowUps) {
    await sendEmail(apiKey, to, e1.subject, e1.html);
    return;
  }
  const e2 = buildEmail2(firstName);
  await Promise.all([
    sendEmail(apiKey, to, e1.subject, e1.html),
    sendEmail(apiKey, to, e2.subject, e2.html, daysFromNow(2)),
  ]);

  const now = Date.now();
  const entries = ([3, 4, 5] as QueuedStep[]).map((step) => {
    const due = now + QUEUED_DELAYS[step] * DAY_MS;
    const item: QueuedQuizEmail = { email, firstName, step, dueAt: new Date(due).toISOString() };
    return { score: due, member: encryptRecord(item) };
  });
  const [first, ...rest] = entries;
  await r().zadd(QUEUE_KEY, first, ...rest);
}

/**
 * Called by the daily nurture-drip cron. Hands every queued email due inside
 * the handoff window to Brevo with its original send time, and removes it from
 * the queue only once Brevo accepts it, so a failed send retries next day.
 */
export async function sendDueQuizEmails(): Promise<{ sent: number; failed: number; dropped: number }> {
  const apiKey = process.env.BREVO_API_KEY || "";
  if (!apiKey) throw new Error("BREVO_API_KEY not configured");

  const redis = r();
  const now = Date.now();
  const members = await redis.zrange<string[]>(QUEUE_KEY, 0, now + HANDOFF_WINDOW_MS, { byScore: true });
  let sent = 0;
  let failed = 0;
  let dropped = 0;

  for (const member of members) {
    let item: QueuedQuizEmail;
    try {
      item = decryptRecord<QueuedQuizEmail>(member);
    } catch {
      console.error("[quizEmailSequence] unreadable queue entry removed");
      await redis.zrem(QUEUE_KEY, member);
      dropped++;
      continue;
    }
    const due = Date.parse(item.dueAt);
    if (due < now - STALE_MS) {
      console.error(`[quizEmailSequence] dropped stale email ${item.step} due ${item.dueAt}`);
      await redis.zrem(QUEUE_KEY, member);
      dropped++;
      continue;
    }
    const { subject, html } = buildQueued(item);
    // Brevo wants scheduledAt in the future; anything due now goes immediately.
    const scheduledAt = due > now + 5 * 60_000 ? item.dueAt : undefined;
    const ok = await sendEmail(apiKey, { email: item.email, name: item.firstName || item.email }, subject, html, scheduledAt);
    if (ok) {
      await redis.zrem(QUEUE_KEY, member);
      sent++;
    } else {
      failed++;
    }
  }
  return { sent, failed, dropped };
}
