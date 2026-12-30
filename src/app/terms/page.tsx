import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms",
  description: `The plain-English terms for using ${SITE_NAME}: what it is, what it is not, and how Pro billing and refunds work.`,
};

const LINK =
  "text-accent underline underline-offset-2 hover:no-underline";

/**
 * Same rule as /privacy: short enough to read, and it describes what the
 * product actually does. If Pro pricing, the trial, or the refund window
 * changes on /pricing, this page changes in the same commit.
 */
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">Terms</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The short version: {SITE_NAME} is an organizer for your medical
          school application, with a free version and an optional paid Pro
          tier, built and run by one med student. It is a tool,
          not an advisor, and it cannot promise you an outcome. By using the
          site you agree to the terms below.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">Who runs this</h2>
        <p className="mt-3 leading-relaxed text-muted">
          {SITE_NAME} is operated by Dylan Nguyen, an individual based in
          Providence, Rhode Island, USA. It is not a company. You can reach
          him at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          A tool, not advice
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-muted">
          <p>
            Everything here is general information to help you stay organized.
            It is not professional admissions, legal, financial or medical
            advice, and nothing on the site promises or implies that you will
            be admitted anywhere.
          </p>
          <p>
            {SITE_NAME} is not affiliated with, endorsed by, or connected to
            the AAMC, AMCAS, or any medical school. AMCAS and MCAT are
            trademarks of the AAMC. School and product names belong to their
            owners and are used only to describe them.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Secondary prompts
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-muted">
          <p>
            Prompts are compiled from public sources and applicant reports.
            Each one shows where it came from and whether it was confirmed on
            the school&apos;s own site. They can be incomplete, out of date, or
            wrong. Always confirm against the school&apos;s actual application
            before you write.
          </p>
          <p>
            The wording of each prompt belongs to the school that wrote it. If
            you represent a school or a source and want something corrected or
            removed, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
              {CONTACT_EMAIL}
            </a>{" "}
            and it will be handled promptly.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">Your content</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Your activities, essays, notes and school list are yours. We do not
          claim any rights to them and do not use them to train anything.
          Where they are stored, and how to delete them, is covered on the{" "}
          <Link href="/privacy" className={LINK}>
            privacy page
          </Link>
          . Without an account your data lives only in your browser, so export
          a backup now and then: we cannot recover it for you.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">Fair use</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Please do not scrape the site in bulk, try to break into it or into
          other people&apos;s accounts, or flood the forms with spam. Accounts
          used that way may be closed.
        </p>
      </section>

      <section className="rounded-2xl border border-navy-100 bg-accent-soft p-6">
        <h2 className="text-lg font-semibold tracking-tight">
          Pro, billing and refunds
        </h2>
        <div className="mt-2 space-y-3 leading-relaxed">
          <p>
            The free version covers everything organizational and stays free.
            Pro is optional. The current prices and exactly what Pro includes
            are on the{" "}
            <Link href="/pricing" className={LINK}>
              pricing page
            </Link>
            . Structured essay feedback is still being built and is not part
            of Pro yet; the pricing page says so before you buy.
          </p>
          <p>
            <strong>Monthly</strong> renews every month until you cancel. You
            can cancel anytime from your account page and keep Pro until the
            end of the month you paid for. <strong>3 months</strong> is a
            single payment that does not renew. The free trial needs no card
            and ends on its own.
          </p>
          <p>
            <strong>Refunds:</strong> full refund within 14 days of buying, no
            questions asked. Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
              {CONTACT_EMAIL}
            </a>{" "}
            from the address on your account. Payments are processed by
            Stripe; we never see your card number.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          No warranty
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          We work hard to keep the site accurate and running, but it is
          provided as is, without warranties of any kind. To the extent the
          law allows, {SITE_NAME} is not liable for indirect or consequential
          losses, such as a missed deadline or an essay written to an outdated
          prompt, and total liability is limited to what you paid for Pro in
          the past 12 months. These terms are governed by the laws of the
          State of Rhode Island, USA.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">Age</h2>
        <p className="mt-3 leading-relaxed text-muted">
          {SITE_NAME} is built for people applying to medical school. You need
          to be at least 13 to use it and at least 18 to buy Pro.
        </p>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold tracking-tight">Changes</h2>
        <p className="mt-2 leading-relaxed text-muted">
          If these terms change in a way that matters, the change is noted
          here with a new date rather than applied quietly.
        </p>
        <p className="mt-4 text-sm text-muted">Last updated: December 2026.</p>
      </section>
    </div>
  );
}
