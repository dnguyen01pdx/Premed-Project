import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${SITE_NAME} collects, what it does not, and how to get your data removed.`,
};

/**
 * Written in plain English on purpose.
 *
 * A privacy policy nobody reads is not a privacy policy, it is a liability
 * shield. This one is short enough to actually read and describes exactly what
 * the code does. If the code changes, this page changes in the same commit.
 */
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">Privacy</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The short version: without an account, nothing you track ever leaves
          your browser. If you choose to sign in, a copy of your dashboard is
          stored so it can follow you between devices. That choice is yours and
          it is reversible.
        </p>
      </header>

      <section className="rounded-2xl border border-navy-100 bg-accent-soft p-6">
        <h2 className="text-lg font-semibold tracking-tight">
          Your tracker is not on our servers
        </h2>
        <p className="mt-2 leading-relaxed">
          Everything on the Secondaries page (which schools you applied to, your
          essays, their statuses, your deadlines, your notes) is saved in your
          own browser using local storage. Unless you choose to sign in, it is never transmitted to us. Without an account, we
          could not show you your own list if you asked us to, because we do not
          have it.
        </p>
        <p className="mt-3 leading-relaxed">
          The tradeoff is that clearing your browser data or switching devices
          loses it. That is why the Export button exists, and why we mention it
          on the page rather than burying it here.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          What we actually collect
        </h2>

        <div className="mt-5 space-y-6">
          <div>
            <h3 className="font-semibold">
              If you submit a prompt
            </h3>
            <p className="mt-1.5 leading-relaxed text-muted">
              We store what you typed: the school, the cycle, the prompt text,
              the length limit, and any note. If you fill in the optional email
              field, we store that too, and we use it for exactly one thing:
              asking you a follow-up question if the submission is unclear. It
              is never published, never sold, and never added to a mailing list.
              Leaving it blank is completely fine.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              If you ask for an email about a school
            </h3>
            <p className="mt-1.5 leading-relaxed text-muted">
              School pages have an optional box: leave your email and we tell
              you when that school&apos;s prompts for the next cycle are added.
              We store the email, which school it was for, and which cycle. We
              use it to send you that one email about that school and nothing
              else. It is never published or sold, and you do not need an
              account to use it.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">A one-way hash of your IP address</h3>
            <p className="mt-1.5 leading-relaxed text-muted">
              When you submit a prompt or ask for a school email, we take your
              IP address, mix it with a
              secret value, and store the scrambled result. This lets us notice
              if one source floods the form with spam. The scrambling only works
              in one direction: the stored value cannot be turned back into your
              IP address. We do not store the address itself.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">A count of page views</h3>
            <p className="mt-1.5 leading-relaxed text-muted">
              When a page loads, your browser sends one small note to our
              database so we know which pages people use: the page address
              (like /secondaries, never anything you typed into it), the
              website that linked you here by domain only (like pinterest.com),
              any utm_ tags on the link, whether the screen is phone, tablet or
              desktop sized, and the time. No cookies, no stored IP address, no
              browser fingerprint, nothing that ties one visit to another or to
              you. We only ever look at totals. A content blocker stops the
              count, and the site works exactly the same.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Nothing else</h3>
            <p className="mt-1.5 leading-relaxed text-muted">
              No advertising trackers. No third-party analytics scripts. The
              only cookie we keep for visitors is the one that keeps you signed
              in, and only if you sign in (it lasts 60 days). Signing in with
              Google also sets one or two short-lived cookies that expire within ten
              minutes. None of them track you, so there is no cookie banner. We do not use your submissions or
              your dashboard to train anything.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Companies that touch your data
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          {SITE_NAME} runs on Vercel, which serves the site and keeps standard
          server logs, and on Neon, which hosts the database. Supabase stores
          the page-view counts described above, plus a short sign-in log if
          you sign in. If you sign in, Google confirms
          your email address. If you buy Pro, Stripe handles the payment: we
          send Stripe your email and an internal account id, and we keep your plan, its end date and
          Stripe&apos;s reference to your purchase. Your card details stay
          with Stripe.
          That is the entire list.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Deleting your data
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-muted">
          <p>
            <strong className="text-foreground">Your tracker:</strong> the Clear
            Everything button on the Secondaries page wipes it immediately, and
            Clear local data on the account page wipes the planner, activities
            and prep notes too. It is your browser, so it is genuinely gone. If
            you are signed in, the synced copy stays until you delete your
            account (below).
          </p>
          <p>
            <strong className="text-foreground">A submission:</strong> email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-accent underline underline-offset-2 hover:no-underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            and say which one, and it gets deleted. You do not have to explain
            why.
          </p>
          <p>
            <strong className="text-foreground">A school email request:</strong>{" "}
            email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-accent underline underline-offset-2 hover:no-underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            from that address and it is removed. Deleting your account also
            removes any requests made with the same email.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          If you sign in
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-muted">
          <p>
            Signing in is optional and the dashboard works fully without it. It
            exists for one reason: so your list is on your phone as well as your
            laptop.
          </p>
          <p>
            When you sign in we store your email address and a copy of your
            dashboard: schools, essays, statuses, interviews, prep notes,
            activities and hours, your personal statement, letters, and your
            weekly planner. We
            use your email to identify your account and to tell you when essay
            feedback launches (one email, and you can reply to opt out of it at
            any time). We do not sell it. The only other list is the
            school email described above, and you are on it only if you asked
            to be.
          </p>
          <p>
            Each time you sign in, we also log a one-line record of it (your
            email, the time, and whether it was a new account) so we can see
            how many people use the site.
          </p>
          <p>
            There are no passwords. You sign in with your Google account, and
            Google confirms your email address to us; we never see your Google
            password. We store only a scrambled version of your session, so a
            database leak does not hand anyone a way into your account.
          </p>
          <p>
            <strong className="text-foreground">Deleting it:</strong> the
            account page has a delete button that removes your email, your
            synced dashboard and your sign-in log from our database
            immediately. Your browser copy
            stays, so deleting the account does not cost you your work.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Under 18
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          This site is built for people applying to medical school, so most
          visitors are adults. Nothing here is aimed at children, and we do not
          knowingly collect information from anyone under 13.
        </p>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold tracking-tight">Questions</h2>
        <p className="mt-2 leading-relaxed text-muted">
          {SITE_NAME} is run by one person, not a company. If something here is
          unclear or you want data removed, email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-accent underline underline-offset-2 hover:no-underline"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          and a human will actually read it.
        </p>
        <p className="mt-4 text-sm text-muted">
          Last updated: December 2026. Changes get noted here rather than applied
          quietly.
        </p>
      </section>

      <p className="text-sm">
        <Link
          href="/how-feedback-works"
          className="text-accent underline underline-offset-4 hover:no-underline"
        >
          See also: what our essay feedback will and will not do
        </Link>
      </p>
    </div>
  );
}
