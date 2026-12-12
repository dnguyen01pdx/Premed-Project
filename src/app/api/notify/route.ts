import { NextResponse } from "next/server";
import { hashSubmitter } from "@/lib/submissions";
import {
  isSignupRateLimited,
  saveSignup,
  validateSignup,
} from "@/lib/signups";

export const runtime = "nodejs";

/** Best-effort client IP. Only ever used hashed, for rate limiting. */
function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/** "Email me when this school's next-cycle prompts are in." */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: a field hidden from humans. Anything that fills it is a bot.
  // Return success so the bot does not learn it was caught.
  const hp = (body as Record<string, unknown>)?.website;
  if (typeof hp === "string" && hp.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const result = validateSignup(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 422 });
  }

  const submitterHash = hashSubmitter(clientIp(req));

  try {
    if (await isSignupRateLimited(submitterHash)) {
      return NextResponse.json(
        { error: "That is a lot of sign-ups in one hour. Try again later." },
        { status: 429 },
      );
    }
    const saved = await saveSignup(
      result.email,
      result.schoolSlug,
      submitterHash,
    );
    if (!saved) {
      return NextResponse.json(
        { error: "We do not know that school." },
        { status: 422 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Could not save that. Try again in a moment." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
