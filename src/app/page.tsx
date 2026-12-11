import Image from "next/image";
import Link from "next/link";
import { HomeSnapshot } from "@/components/HomeSnapshot";
import { getStats, listSchools } from "@/lib/queries";
import { TOTAL_QUESTIONS } from "@/lib/interview-questions";
import { CycleRoute } from "@/components/CycleRoute";
import { MedMappedPosts } from "@/components/MedMappedPosts";
import { TrackerFrame } from "@/components/home/TrackerFrame";
import {
  InterviewsPreview,
  PlannerPreview,
  PrimaryPreview,
} from "@/components/StagePreviews";

export const revalidate = 3600;

/**
 * The landing page, rebuilt Dec 10 2026 to the layout and copy rules in
 * .claude/skills/design-taste-frontend (tasteskill 2.5.1).
 *
 * Kind: software.
 * Dealt: hero `centred` (deal.mjs --type software --has ui), close `close-type`,
 *   rhythm `dark-band`, buttons tonal, mark `ring`.
 *   Nav and footer are NOT dealt: MD Atlas is a product people work inside,
 *   so the page keeps the app's own SiteHeader and footer rather than a
 *   brochure nav. Type and palette are not dealt either: AGENTS.md requires
 *   the Med Mapped look (ink #0e3b46, denim teal, coral, Big Shoulders
 *   Display, Archivo, DM Mono), and the blog and the app must stay in step.
 *
 * The screens, one section each:
 *   1 hero        what it is, who for, the tracker itself in the window
 *   2 planner     the week grid, totalled by category
 *   3 primary     the activity list with its hour counts
 *   4 interviews  the pipeline and the unsent thank-you note
 *   5 cycle       the dark band: where the year is right now
 *   6 blog        three real posts from Med Mapped
 *   7 questions   the FAQ, including the essay policy, and who built this
 *   8 close       one heading, one line, one button
 *
 * A returning applicant never reads any of it: HomeSnapshot replaces the
 * pitch with their own status, which is why it sits above the hero.
 */
export default async function HomePage() {
  const [stats, schools] = await Promise.all([getStats(), listSchools()]);
  const withoutPrompts = schools.length - stats.schools;

  return (
    <div className="page-full">
      {/* Returning users see their status here instead of the pitch. */}
      <div className="mx-auto w-[min(100%-2.5rem,1280px)] pt-12 empty:hidden">
        <HomeSnapshot />
      </div>

      {/* ---------------------------------------------------------- hero -- */}
      <section className="screen overflow-hidden bg-navy-900 text-white lg:h-[100svh]">
        <div className="wrap flex min-h-0 flex-1 flex-col">
          <div className="mx-auto max-w-[880px] text-center">
            <p className="hero-enter kicker !text-coral-pop">
              Free version · Part of Med Mapped
            </p>
            <h1
              className="hero-enter mx-auto mt-4 max-w-[20ch] text-5xl leading-[0.95] sm:text-7xl"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Application tracker for premeds
            </h1>
            <p
              className="hero-enter mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-navy-100"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              Log your hours from sophomore year, write Work &amp; Activities
              against the AMCAS limits, and keep every secondary and interview
              in one place. {stats.prompts.toLocaleString()} prompts from{" "}
              {stats.schools} MD programs are already in it.
            </p>
            <div
              className="hero-enter mt-8 flex flex-wrap justify-center gap-3"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              <Link
                href="/dashboard"
                className="lift bg-white px-7 py-3.5 text-navy-900 hover:bg-navy-50"
              >
                Open the dashboard
              </Link>
              <Link
                href="/pricing"
                className="lift rounded-[0.3rem] border-2 border-white/40 px-7 py-3.5 font-[family-name:var(--font-label)] text-[13px] font-medium tracking-[0.08em] text-white uppercase hover:bg-white/10"
              >
                See what is free
              </Link>
            </div>
          </div>

          {/* The product itself: the school list beside the open school. */}
          <div
            className="hero-frame hero-enter mt-10 min-h-0 flex-1"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <div className="h-full overflow-hidden">
              <TrackerFrame />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- planner -- */}
      <section className="screen" aria-labelledby="planner-heading">
        <div className="wrap">
          <div className="cols gap-y-10">
            <div className="c-text">
              <p className="kicker">Every week, all four years</p>
              <h2 id="planner-heading" className="mt-3 text-4xl sm:text-5xl">
                Your week, totalled by category
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Put in your classes, shifts, lab time and volunteering once. The planner adds the hours up by AMCAS activity type, and keeps the ones that count on an application apart from the ones that do not.
              </p>
              <Link
                href="/planner"
                className="lift mt-7 inline-block rounded-md border-2 border-navy-900 bg-surface px-4 py-2 font-[family-name:var(--font-label)] text-[13px] font-medium tracking-[0.08em] text-navy-900 uppercase"
              >
                Lay out my week
              </Link>
            </div>
            <div className="c-vis">
              <PlannerPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- primary -- */}
      <section className="screen bg-sunken" aria-labelledby="primary-heading">
        <div className="wrap">
          <div className="cols gap-y-10">
            <div className="c-text">
              <p className="kicker">Sophomore year through May</p>
              <h2 id="primary-heading" className="mt-3 text-4xl sm:text-5xl">
                Activities, with their verifiers
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Log each activity with its hours, dates and a supervisor you can list as a contact. Come April, your Work &amp; Activities entries and personal statement are written here, with the character limits counted as you type.
              </p>
              <Link
                href="/primary"
                className="lift mt-7 inline-block rounded-md border-2 border-navy-900 bg-surface px-4 py-2 font-[family-name:var(--font-label)] text-[13px] font-medium tracking-[0.08em] text-navy-900 uppercase"
              >
                Start logging
              </Link>
            </div>
            <div className="c-vis">
              <PrimaryPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- interviews -- */}
      <section className="screen" aria-labelledby="interviews-heading">
        <div className="wrap">
          <div className="cols gap-y-10">
            <div className="c-text">
              <p className="kicker">September through March</p>
              <h2 id="interviews-heading" className="mt-3 text-4xl sm:text-5xl">
                Invites, dates and {TOTAL_QUESTIONS} questions
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Keep track of invites, dates and formats, with a reminder for any thank-you note still unsent. Each practice question carries a short note on what the interviewer wants to learn from the answer.
              </p>
              <Link
                href="/interviews"
                className="lift mt-7 inline-block rounded-md border-2 border-navy-900 bg-surface px-4 py-2 font-[family-name:var(--font-label)] text-[13px] font-medium tracking-[0.08em] text-navy-900 uppercase"
              >
                Prep interviews
              </Link>
            </div>
            <div className="c-vis">
              <InterviewsPreview />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------- the dark band: now -- */}
      <section
        className="screen on-navy bg-navy-900 text-navy-100"
        aria-labelledby="cycle-heading"
      >
        <div className="wrap">
          <div className="cols gap-y-10">
            <div className="c-text">
              <p className="kicker">The application year</p>
              <h2
                id="cycle-heading"
                className="mt-3 text-4xl text-white sm:text-5xl"
              >
                Where the year is right now
              </h2>
              <p className="mt-5 leading-relaxed">
                The application year has four stops, and the one you are
                standing on decides what is worth doing this month. A sophomore
                logging hours is already in the app when their year arrives.
              </p>
              <Link
                href="/secondaries"
                className="lift mt-7 inline-block rounded-[0.3rem] border-2 border-white/40 px-4 py-2 font-[family-name:var(--font-label)] text-[13px] font-medium tracking-[0.08em] text-white uppercase hover:bg-white/10"
              >
                See the secondaries tracker
              </Link>
            </div>
            <div className="c-vis">
              <CycleRoute now={new Date()} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- blog -- */}
      <section className="screen bg-sunken">
        <div className="wrap">
          <MedMappedPosts />
        </div>
      </section>

      {/* ----------------------------------------------------- questions -- */}
      <section className="screen" aria-labelledby="faq-heading">
        <div className="wrap">
          <div className="cols gap-y-8">
            <div className="c-text">
              <h2 id="faq-heading" className="text-4xl sm:text-5xl">
                Questions
              </h2>
              {/* Who built this, as proof rather than a card of its own. */}
              <div className="mt-8">
                <div className="border-line h-11 w-11 overflow-hidden rounded-full border">
                  <Image
                    src="/img/dylan-480.webp"
                    alt="Dylan Nguyen"
                    width={480}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-muted">
                  <span className="text-foreground font-semibold">
                    Built by Dylan
                  </span>
                  , a medical student at Brown who wanted this when he applied.{" "}
                  <Link
                    href="/about"
                    className="text-accent font-medium whitespace-nowrap underline underline-offset-4 hover:no-underline"
                  >
                    More
                  </Link>
                </p>
              </div>
            </div>

            <div className="c-vis divide-line border-line divide-y border-y">
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  Do you write essays for me?
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-muted">
                  No. MD Atlas will never write or rewrite your essays, on any
                  plan.{" "}
                  <Link
                    href="/how-feedback-works"
                    className="text-accent font-medium underline underline-offset-2 hover:no-underline"
                  >
                    Read the full policy
                  </Link>
                  .
                </div>
              </details>

              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  What is free, and what is Pro?
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-muted">
                  The free version has the planner, activity log, prompt
                  database and the secondaries and interviews trackers, with no
                  limit on schools or essays. Pro is $20 a month or $49 for
                  three months, and adds the full Essay Map and ranked
                  suggestions, with feedback on drafts to come.{" "}
                  <Link
                    href="/pricing"
                    className="text-accent font-medium underline underline-offset-2 hover:no-underline"
                  >
                    See the full breakdown
                  </Link>
                  .
                </div>
              </details>

              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  Where do the prompts come from?
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-muted">
                  Mostly from prep sites and past applicants, not from the
                  schools themselves. Each prompt shows its source and the year
                  it was reported for, so check against your own secondary
                  before you write. {stats.prompts.toLocaleString()} prompts
                  cover {stats.schools} of {schools.length} programs
                  {withoutPrompts > 0
                    ? `; ${withoutPrompts} have none yet`
                    : ""}
                  .{" "}
                  <Link
                    href="/submit"
                    className="text-accent font-medium underline underline-offset-2 hover:no-underline"
                  >
                    Send us a prompt
                  </Link>
                  .
                </div>
              </details>

              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  Do I need an account?
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-muted">
                  No. Every part works without one and your work saves in this
                  browser. Sign in with Google when you want it backed up and
                  on another device; nothing you added gets lost when you do.
                </div>
              </details>

              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                  What happens to my data after my cycle ends?
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-muted">
                  It stays as long as you want it, and you can download
                  everything as a spreadsheet at any time. Delete your account
                  and the copy on the server goes right away; the copy in your
                  browser stays until you clear it.
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- close -- */}
      <section className="screen bg-navy-900 text-navy-100">
        <div className="wrap">
          <h2 className="max-w-[18ch] text-5xl text-white sm:text-7xl">
            Start with whichever part you need today
          </h2>
          <p className="mt-6 max-w-[52ch] leading-relaxed">
            The planner and the activity log work with no account. MD Atlas
            never writes your essays, on any plan.
          </p>
          <Link
            href="/dashboard"
            className="lift mt-12 block bg-white px-8 py-10 text-center !text-2xl text-navy-900 hover:bg-navy-50 sm:py-14"
          >
            Open the dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
