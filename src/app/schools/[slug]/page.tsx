import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotifyForm } from "@/components/NotifyForm";
import { PromptCard } from "@/components/PromptCard";
import { CURRENT_CYCLE, NEXT_CYCLE, PUBLIC_URL, SITE_NAME } from "@/lib/config";
import {
  getOverlapGroups,
  getSchoolBySlug,
  getSchoolPrompts,
  listSchools,
  type OverlapGroup,
  type PromptRow,
} from "@/lib/queries";

export const revalidate = 3600;

/** Pre-render every school page at build time. These are the SEO surface. */
export async function generateStaticParams() {
  const schools = await listSchools();
  return schools.map((s) => ({ slug: s.slug }));
}

function groupByCycle(rows: PromptRow[]): [string, PromptRow[]][] {
  const map = new Map<string, PromptRow[]>();
  for (const r of rows) {
    const list = map.get(r.cycleYear) ?? [];
    list.push(r);
    map.set(r.cycleYear, list);
  }
  // Newest cycle first.
  return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [school, rows] = await Promise.all([
    getSchoolBySlug(slug),
    getSchoolPrompts(slug),
  ]);
  if (!school) return {};

  // The title names the cycle the newest text actually comes from, never
  // CURRENT_CYCLE by default: a 2024-2025 prompt must not be sold as this
  // year's in a search result (AGENTS.md, non-negotiable 5).
  const latest = groupByCycle(rows)[0];
  const canonical = `/schools/${school.slug}`;

  if (!latest) {
    return {
      title: `${school.name} secondary essay prompts`,
      description: `${school.name} secondary essay prompts are not on file yet. Track the school in the free version of ${SITE_NAME} and send the prompts in when your secondary arrives.`,
      alternates: { canonical },
    };
  }

  const [cycle, list] = latest;
  const title = `${school.name} Secondary Essay Prompts (${cycle})`;
  const description = `${list.length} secondary essay ${
    list.length === 1 ? "prompt" : "prompts"
  } on file for ${school.name} from the ${cycle} cycle, with word and character limits. Track every essay in the free version of ${SITE_NAME}.`;

  return {
    title,
    description,
    alternates: { canonical },
    // A page-level openGraph replaces the layout's rather than merging with
    // it, so siteName and type are repeated here.
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
    },
  };
}

/** "1,000 characters", "250 words", or both joined, for the summary line. */
function totalLimits(list: PromptRow[]): string | null {
  let words = 0;
  let chars = 0;
  for (const p of list) {
    if (p.limitValue === null) continue;
    if (p.limitUnit === "words") words += p.limitValue;
    if (p.limitUnit === "characters") chars += p.limitValue;
  }
  const parts: string[] = [];
  if (words > 0) parts.push(`${words.toLocaleString()} words`);
  if (chars > 0) parts.push(`${chars.toLocaleString()} characters`);
  return parts.length ? parts.join(" plus ") : null;
}

/** Small stable hash, used only to spread tie-breaks across schools. */
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

type SharedType = { key: string; label: string; others: number };
type RelatedSchool = {
  slug: string;
  name: string;
  sameState: boolean;
  shared: number;
};

/**
 * What this school has in common with the rest of the corpus: for each essay
 * type it asks, how many other schools ask it too, and which schools share
 * the most question types. Both are computed from the same latest-cycle rows
 * the overlap view uses, so the numbers here match what the tracker shows.
 */
function overlapFor(
  slug: string,
  state: string | null,
  groups: OverlapGroup[],
): { sharedTypes: SharedType[]; related: RelatedSchool[] } {
  const sharedTypes: SharedType[] = [];
  const tally = new Map<string, RelatedSchool & { types: Set<string> }>();

  for (const g of groups) {
    if (!g.prompts.some((p) => p.schoolSlug === slug)) continue;

    sharedTypes.push({
      key: g.typeKey,
      label: g.typeLabel,
      others: Math.max(0, g.schoolCount - 1),
    });

    for (const p of g.prompts) {
      if (p.schoolSlug === slug) continue;
      const entry = tally.get(p.schoolSlug) ?? {
        slug: p.schoolSlug,
        name: p.schoolName,
        sameState: Boolean(state) && p.schoolState === state,
        shared: 0,
        types: new Set<string>(),
      };
      entry.types.add(g.typeKey);
      entry.shared = entry.types.size;
      tally.set(p.schoolSlug, entry);
    }
  }

  // Same-state schools first (people apply regionally), then the most shared
  // question types. Ties break on a per-page hash rather than the alphabet,
  // so the links do not all pile onto the schools that start with "A".
  const related = [...tally.values()]
    .sort(
      (a, b) =>
        Number(b.sameState) - Number(a.sameState) ||
        b.shared - a.shared ||
        hash(slug + a.slug) - hash(slug + b.slug),
    )
    .slice(0, 8)
    .map(({ slug: s, name, sameState, shared }) => ({
      slug: s,
      name,
      sameState,
      shared,
    }));

  return {
    sharedTypes: sharedTypes.sort((a, b) => b.others - a.others),
    related,
  };
}

export default async function SchoolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [school, rows, groups] = await Promise.all([
    getSchoolBySlug(slug),
    getSchoolPrompts(slug),
    getOverlapGroups(),
  ]);

  if (!school) notFound();

  const byCycle = groupByCycle(rows);
  const latest = byCycle[0] ?? null;
  const sourceUrl = rows.find((r) => r.source)?.source ?? null;
  const shortName = school.shortName ?? school.name;
  const trackHref = `/secondaries?add=${encodeURIComponent(school.slug)}`;

  const latestList = latest?.[1] ?? [];
  const optionalCount = latestList.filter((p) => p.optional).length;
  const requiredCount = latestList.length - optionalCount;
  const limits = totalLimits(latestList);
  const { sharedTypes, related } = overlapFor(school.slug, school.state, groups);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${PUBLIC_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Secondary prompts by school",
        item: `${PUBLIC_URL}/schools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: school.name,
        item: `${PUBLIC_URL}/schools/${school.slug}`,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div>
        <Link
          href="/schools"
          className="text-xs text-accent underline underline-offset-2 hover:no-underline"
        >
          &larr; All schools
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          {school.name} secondary essay prompts
        </h1>
        <p className="mt-2 text-sm text-muted">
          {[school.city, school.state].filter(Boolean).join(", ")}
          {school.degree && `, ${school.degree}`}
          {rows.length > 0 && `, ${rows.length} prompts on file`}
        </p>
        {school.websiteUrl && (
          <a
            href={school.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-accent underline underline-offset-2 hover:no-underline"
          >
            School admissions page
          </a>
        )}

        {/* A plain-words summary of the newest cycle we hold. It names that
            cycle rather than assuming the current one, same as the title. */}
        {latest && (
          <p className="mt-4 max-w-2xl leading-relaxed">
            The newest {school.name} secondary we have is from the {latest[0]}{" "}
            cycle
            {latest[0] !== CURRENT_CYCLE && ", so check it against your own"}:{" "}
            {latestList.length} {latestList.length === 1 ? "prompt" : "prompts"}
            {optionalCount > 0 &&
              ` (${requiredCount} required, ${optionalCount} optional)`}
            {limits && `, with limits that add up to ${limits}`}.
          </p>
        )}
      </div>

      {/* The one ask on this page: put the school in the free tracker. It
          points at the tracker, not at Pro, on purpose (see UpgradeCallout). */}
      {latest && (
        <section className="rounded-2xl border border-navy-100 bg-accent-soft p-5 sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight">
            Applying to {shortName}?
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Add it to your secondaries tracker and these prompts come with it.
            Mark each essay as you write it, set the deadline, and see which of
            your other schools ask the same question. It&apos;s part of the
            free version, and you don&apos;t need an account!
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={trackHref}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover"
            >
              Track {shortName} in {SITE_NAME}
            </Link>
            <Link
              href="/secondaries"
              className="rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent"
            >
              See how the tracker works
            </Link>
          </div>
        </section>
      )}

      {byCycle.length === 0 && (
        <section className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-lg font-semibold tracking-tight">
            No prompts on file yet
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">
            {school.name} is listed because it is an accredited MD program, but
            its secondary prompts have not been collected yet. Many schools do
            not publish their prompts at all until they send you a secondary.
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            If you received a secondary from this school, sending the prompts
            along is the single most useful thing you could do for the next
            applicant.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/prompts"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover"
            >
              Browse schools we do have
            </Link>
            <Link
              href="/submit"
              className="rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent"
            >
              I have this school&apos;s prompts
            </Link>
            <Link
              href={trackHref}
              className="rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent"
            >
              Track it anyway
            </Link>
          </div>
        </section>
      )}

      {byCycle.map(([cycle, list]) => (
        <section key={cycle}>
          <h2 className="mb-3 text-sm font-semibold">
            {cycle} cycle
            {cycle !== CURRENT_CYCLE && (
              <span className="ml-2 font-normal text-muted normal-case">
                (prior cycle, may not repeat)
              </span>
            )}
          </h2>
          <div className="space-y-3">
            {list.map((p) => (
              <PromptCard key={p.id} prompt={p} showSchool={false} />
            ))}
          </div>
        </section>
      ))}

      {/* The only place the site asks for an email without an account. The
          promise is printed in NotifyForm and repeated on /privacy. */}
      <section className="rounded-xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-semibold tracking-tight">
          {latest
            ? `Applying in the ${NEXT_CYCLE} cycle?`
            : `Want ${shortName}'s prompts when we get them?`}
        </h2>
        <p className="mt-2 mb-4 max-w-2xl text-sm leading-relaxed text-muted">
          Schools often change their secondary from one year to the next.
          Leave your email and we&apos;ll tell you when {shortName}&apos;s{" "}
          {NEXT_CYCLE} prompts are on this page.
        </p>
        <div className="max-w-xl">
          <NotifyForm
            schoolSlug={school.slug}
            schoolName={shortName}
            cycle={NEXT_CYCLE}
          />
        </div>
      </section>

      {sharedTypes.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight">
            Questions {shortName} shares with other schools
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Most secondaries ask versions of the same few questions. An essay
            you write for one of these can be the starting draft for the
            others.
          </p>
          <ul className="mt-4 divide-y divide-line">
            {sharedTypes.map((t) => (
              <li
                key={t.key}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5 text-sm"
              >
                <span className="font-medium">{t.label}</span>
                <Link
                  href={`/prompts?type=${encodeURIComponent(t.key)}`}
                  className="text-accent underline underline-offset-2 hover:no-underline"
                >
                  {t.others === 0
                    ? "Only here so far"
                    : `Also asked by ${t.others} other ${
                        t.others === 1 ? "school" : "schools"
                      }`}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold tracking-tight">
            Schools with similar secondaries
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/schools/${r.slug}`}
                  className="flex h-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-xl border border-line bg-surface px-4 py-3 text-sm hover:border-accent hover:bg-accent-soft"
                >
                  <span className="font-medium">{r.name}</span>
                  <span className="text-xs text-muted">
                    {r.shared} shared question{" "}
                    {r.shared === 1 ? "type" : "types"}
                    {r.sameState && ", same state"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sourceUrl && (
        <p className="text-xs text-muted">
          Compiled from public sources including{" "}
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="underline underline-offset-2"
          >
            this listing
          </a>
          . Verify against the school&apos;s own application before you write.
        </p>
      )}
    </div>
  );
}
