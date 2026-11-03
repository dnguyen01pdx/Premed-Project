import "server-only";
import { PAGE_VIEWS } from "@/lib/config";

/**
 * Sign-in log shared with Dylan's Lecture Guides site: one row per MD Atlas
 * sign-in in the Supabase table public.usage_events (Dylan, 11/3: "logins to
 * MD Atlas onto the same supabase"). Server-side only, with the secret key
 * from Vercel's Supabase integration (SUPABASE_SECRET_KEY), never the
 * publishable one. If the key isn't set, nothing is logged and sign-in still
 * works. /privacy describes these rows; change it first if the fields change.
 * Deleting an account also deletes its rows (deleteUsageEvents below), since
 * /privacy promises the email is gone immediately.
 */
export const USAGE_SITE = "atlas.medmapped.com";

function target() {
  const base = (process.env.SUPABASE_URL || PAGE_VIEWS.url || "").replace(/\/$/, "");
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!base || !key) return null;
  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  if (!key.startsWith("sb_")) headers.Authorization = `Bearer ${key}`; // older JWT-style keys
  return { url: `${base}/rest/v1/usage_events`, headers };
}

async function call(url: string, init: RequestInit, what: string) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 2500);
  try {
    const r = await fetch(url, { ...init, signal: ctl.signal });
    if (!r.ok) console.error(`usage ${what} failed`, r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    console.error(`usage ${what} error`, String((e as Error)?.message || e));
  } finally {
    clearTimeout(timer);
  }
}

/** Logs one sign-in. Never throws and never holds sign-in up for long. */
export async function logSignIn(email: string, isNew: boolean) {
  const t = target();
  if (!t) {
    console.error("usage log skipped: SUPABASE_SECRET_KEY not set");
    return;
  }
  await call(
    t.url,
    {
      method: "POST",
      headers: t.headers,
      body: JSON.stringify({
        email,
        name: null,
        event: "signin",
        guide: isNew ? "new account" : null,
        site: USAGE_SITE,
      }),
    },
    "log",
  );
}

/** Removes every MD Atlas sign-in row for this email (account deletion). */
export async function deleteUsageEvents(email: string) {
  const t = target();
  if (!t) return;
  const q = `?email=eq.${encodeURIComponent(email)}&site=eq.${encodeURIComponent(USAGE_SITE)}`;
  await call(t.url + q, { method: "DELETE", headers: t.headers }, "delete");
}
