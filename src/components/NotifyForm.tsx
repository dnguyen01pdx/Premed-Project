"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * "Email me when this school's next-cycle prompts are in."
 *
 * The promise printed under the field is the whole contract: one email about
 * this school, nothing else. /privacy says the same thing. If what gets sent
 * ever changes, change both in the same commit.
 */
export function NotifyForm({
  schoolSlug,
  schoolName,
  cycle,
}: {
  schoolSlug: string;
  /** Short name for the copy, e.g. "Albany". */
  schoolName: string;
  /** The cycle being waited for, e.g. "2027-2028". */
  cycle: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const fieldId = `notify-email-${schoolSlug}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setState("sending");
    setError(null);

    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: String(fd.get("email") ?? ""),
          schoolSlug,
          website: String(fd.get("website") ?? ""),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Something went wrong. Try again.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError("Could not reach the server. Check your connection.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <p
        role="status"
        className="rounded-xl border border-ok/30 bg-ok-soft p-4 text-sm text-ok"
      >
        <strong>You&apos;re on the list!</strong> We will email you once when{" "}
        {schoolName}&apos;s {cycle} prompts are in.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <label htmlFor={fieldId} className="sr-only">
          Your email
        </label>
        <input
          id={fieldId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 basis-56 rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm placeholder:text-muted"
        />
        {/* Honeypot. Hidden from people and from screen readers; bots fill it. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent hover:bg-accent-hover disabled:opacity-60"
        >
          {state === "sending" ? "Saving..." : "Email me"}
        </button>
      </div>

      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      <p className="text-xs leading-relaxed text-muted">
        One email when {schoolName}&apos;s {cycle} prompts are added, and
        nothing else. No account needed.{" "}
        <Link
          href="/privacy"
          className="underline underline-offset-2 hover:no-underline"
        >
          Privacy
        </Link>
      </p>
    </form>
  );
}
