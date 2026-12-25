const BREVO_API_KEY = process.env.BREVO_API_KEY || "";
const BREVO_BASE_URL = "https://api.brevo.com/v3";

interface DiscoveryEmailParams {
  email: string;
  name: string;
}

export async function sendDiscoveryIntakeEmail({ email, name }: DiscoveryEmailParams): Promise<boolean> {
  if (!BREVO_API_KEY || !email) return false;

  const firstName = name?.split(" ")[0] || "there";

  const html = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f6f1e8;font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f6f1e8;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid rgba(0,0,0,.08);">

        <!-- Header -->
        <tr><td style="background:#2c2a26;padding:24px 36px;">
          <p style="margin:0;font-family:Georgia,serif;font-size:1.1rem;font-weight:700;letter-spacing:.18em;color:#f6f1e8;text-transform:uppercase;">VERIDIAN</p>
          <p style="margin:4px 0 0;font-size:.65rem;font-weight:700;letter-spacing:.28em;color:#c8a84b;text-transform:uppercase;">Clinic</p>
        </td></tr>

        <!-- Body -->
        <tr><td style="padding:40px 36px;">
          <p style="margin:0 0 8px;font-size:.65rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#c8a84b;">Booking confirmed</p>
          <h1 style="margin:0 0 20px;font-size:1.9rem;font-weight:500;color:#2c2a26;line-height:1.2;">
            Your Personal Health Review is booked, ${firstName}.
          </h1>
          <p style="margin:0 0 20px;font-size:.95rem;color:#5a534a;line-height:1.9;">
            To make the most of your 30 minutes, please complete our secure health questionnaire before your appointment. It takes about 10 minutes, and the GP reads your answers before you meet.
          </p>

          <!-- Divider -->
          <div style="height:2px;background:#c8a84b;margin:0 0 28px;"></div>

          <p style="margin:0 0 20px;"><a href="https://veridianclinic.com/intake?for=review" style="display:inline-block;background:#c8a84b;color:#2c2a26;padding:14px 26px;font-size:.92rem;font-weight:700;text-decoration:none;">Complete your health questionnaire</a></p>
          <p style="margin:0 0 28px;font-size:.85rem;color:#5a534a;line-height:1.7;">
            You can attach recent blood results to the form. Please do not send health information by email.
          </p>

          <!-- What happens next -->
          <table cellpadding="0" cellspacing="0" width="100%" style="background:#2c2a26;margin-bottom:28px;">
            <tr><td style="padding:22px 24px;">
              <p style="margin:0 0 10px;font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c8a84b;">What happens next</p>
              <ul style="margin:0;padding-left:18px;font-size:.86rem;color:rgba(246,241,232,.8);line-height:2.1;">
                <li>Complete the secure questionnaire</li>
                <li>The GP reads your answers before you meet</li>
                <li>You have a 30-minute video consultation</li>
                <li>Within 24 hours you receive your written Personal Health Blueprint and 90-day plan</li>
              </ul>
            </td></tr>
          </table>

          <p style="margin:0;font-size:.8rem;color:#8a8278;line-height:1.7;">
            Questions? Reply to this email or contact us at
            <a href="mailto:support@veridianclinic.com" style="color:#2c2a26;">support@veridianclinic.com</a>
          </p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:20px 36px;border-top:1px solid rgba(0,0,0,.07);">
          <p style="margin:0;font-size:.72rem;color:#aaa49c;line-height:1.7;">
            Veridian Clinic · A trading name of Olympus Premium Health Ltd<br>
            82A James Carter Road, Mildenhall, Bury St. Edmunds, Suffolk, IP28 7DE<br>
            Registered clinical activities via <a href="https://thanksdoc.co.uk" style="color:#2c2a26;">ThanksDoc</a>
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
`;

  try {
    const resp = await fetch(`${BREVO_BASE_URL}/smtp/email`, {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: "Veridian Clinic", email: "support@veridianclinic.com" },
        to: [{ email, name }],
        replyTo: { email: "support@veridianclinic.com", name: "Dr Taiwo, Veridian Clinic" },
        subject: "Your Personal Health Review is booked: please complete your questionnaire",
        htmlContent: html,
        tags: ["discovery-intake"],
      }),
    });
    return resp.ok;
  } catch {
    return false;
  }
}
