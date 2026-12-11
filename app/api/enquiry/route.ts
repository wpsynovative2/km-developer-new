import { normalizeIndianMobile } from "@/lib/contact";

/**
 * Website enquiries.
 * Browser → this route (reCAPTCHA v3 check) → Google Apps Script web app,
 * which appends a row to the Google Sheet and emails the team
 * (see google-apps-script/Code.gs).
 */

const MIN_SCORE = 0.5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = Record<string, unknown>;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function fail(error: string, status = 400) {
  return Response.json({ ok: false, error }, { status });
}

async function verifyRecaptcha(token: string, secret: string) {
  const body = new URLSearchParams({ secret, response: token });
  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body,
    signal: AbortSignal.timeout(8000),
  });
  const result = (await res.json()) as { success?: boolean; score?: number; action?: string };
  return Boolean(result.success) && (result.score ?? 0) >= MIN_SCORE && result.action === "enquiry";
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 10_000) return fail("Your enquiry is too long. Shorten the message and try again.", 413);

  let data: Payload;
  try {
    data = JSON.parse(raw) as Payload;
  } catch {
    return fail("We couldn't read that enquiry. Refresh the page and try again.");
  }

  // Honeypot filled in: answer as if it worked so bots learn nothing.
  if (text(data.company, 200)) return Response.json({ ok: true });

  const name = text(data.name, 100);
  const phone = normalizeIndianMobile(text(data.phone, 30));
  const email = text(data.email, 150);
  const project = text(data.project, 120);
  const message = text(data.message, 2000);
  const source = text(data.source, 80);
  const page = text(data.page, 500);

  if (name.length < 2) return fail("Enter your full name.");
  if (!phone) return fail("Enter a 10-digit Indian mobile number, for example 98765 43210.");
  if (email && !EMAIL_RE.test(email)) return fail("Enter a valid email address, or leave it blank.");

  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
  if (recaptchaSecret) {
    const token = text(data.recaptchaToken, 4000);
    if (!token) return fail("The spam check didn't run. Refresh the page and try again.");
    try {
      if (!(await verifyRecaptcha(token, recaptchaSecret))) {
        return fail("The spam check didn't pass. Refresh the page and try again, or call us directly.", 403);
      }
    } catch (err) {
      console.error("reCAPTCHA verification failed", err);
      return fail("The spam check is unavailable right now. Try again in a minute, or call us directly.", 502);
    }
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.error("GOOGLE_SCRIPT_URL is not set; enquiry not delivered.");
    return fail("Online enquiries are unavailable right now. Call or WhatsApp us instead.", 503);
  }

  try {
    // Apps Script answers a POST with a redirect to the result; fetch follows it.
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        email,
        project: project || "General enquiry",
        message,
        source,
        page,
        secret: process.env.GOOGLE_SCRIPT_SECRET ?? "",
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !result?.ok) {
      console.error("Apps Script rejected the enquiry", res.status, result?.error);
      return fail("Your enquiry wasn't saved. Try again, or call us directly.", 502);
    }
  } catch (err) {
    console.error("Could not reach Apps Script", err);
    return fail("Your enquiry wasn't sent. Try again, or call us directly.", 502);
  }

  return Response.json({ ok: true });
}
