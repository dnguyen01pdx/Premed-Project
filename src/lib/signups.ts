import "server-only";
import { and, asc, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { emailSignups, schools } from "@/db/schema";
import { NEXT_CYCLE } from "./config";

/** Per submitter, per hour. A person asks about a handful of schools. */
const RATE_LIMIT = 30;

export type SignupResult =
  | { ok: true; email: string; schoolSlug: string }
  | { ok: false; error: string };

/** Shape check only. Whether the school exists is checked against the database. */
export function validateSignup(raw: unknown): SignupResult {
  const f = (raw ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const email = str(f.email).toLowerCase();
  if (!email) return { ok: false, error: "Enter your email." };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "That email does not look right." };
  }

  const schoolSlug = str(f.schoolSlug);
  if (!schoolSlug || schoolSlug.length > 200) {
    return { ok: false, error: "Pick a school first." };
  }

  return { ok: true, email, schoolSlug };
}

export async function isSignupRateLimited(
  submitterHash: string,
): Promise<boolean> {
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const [row] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(emailSignups)
    .where(
      and(
        eq(emailSignups.submitterHash, submitterHash),
        gte(emailSignups.createdAt, hourAgo),
      ),
    );
  return (row?.n ?? 0) >= RATE_LIMIT;
}

/**
 * Saves a signup for the next cycle. Returns false when the school slug is not
 * one we know. Asking twice is not an error: the unique index makes the second
 * insert a no-op, and the caller reports success either way so the form never
 * reveals whether an address was already on the list.
 */
export async function saveSignup(
  email: string,
  schoolSlug: string,
  submitterHash: string,
): Promise<boolean> {
  const [school] = await db
    .select({ slug: schools.slug })
    .from(schools)
    .where(eq(schools.slug, schoolSlug))
    .limit(1);
  if (!school) return false;

  await db
    .insert(emailSignups)
    .values({ email, schoolSlug, cycleYear: NEXT_CYCLE, submitterHash })
    .onConflictDoNothing();
  return true;
}

/** Every signup, newest first, for /admin/signups. */
export async function listSignups() {
  return db
    .select({
      id: emailSignups.id,
      email: emailSignups.email,
      schoolSlug: emailSignups.schoolSlug,
      schoolName: schools.name,
      cycleYear: emailSignups.cycleYear,
      createdAt: emailSignups.createdAt,
    })
    .from(emailSignups)
    .leftJoin(schools, eq(emailSignups.schoolSlug, schools.slug))
    .orderBy(desc(emailSignups.createdAt), asc(emailSignups.email))
    .limit(5000);
}

export async function deleteSignup(id: string) {
  await db.delete(emailSignups).where(eq(emailSignups.id, id));
}

/** Used by account deletion, so "delete my email" means every copy of it. */
export async function deleteSignupsForEmail(email: string) {
  await db
    .delete(emailSignups)
    .where(eq(emailSignups.email, email.trim().toLowerCase()));
}
