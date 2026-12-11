import { Badge, OutlineBadge } from "@/components/Badge";

/**
 * The homepage's app frame: the product itself, big, in one window.
 *
 * The list of schools sits beside the open school's essays, which is what
 * the Secondaries tracker actually looks like with a cycle's worth of work
 * in it. Both panes hold more rows than the frame shows, so the window is
 * cut by the hero's fade rather than ending in an empty strip.
 *
 * Sample data, like the rest of the homepage previews: aria-hidden, built
 * from the app's own tokens so it follows every design change instead of
 * going stale the way a screenshot does.
 */

const SCHOOLS: Array<{ name: string; meta: string; state: "done" | "work" | "open" }> = [
  { name: "Johns Hopkins", meta: "4 essays · 2 left", state: "work" },
  { name: "Duke", meta: "3 essays · submitted", state: "done" },
  { name: "Emory", meta: "5 essays · 5 left", state: "open" },
  { name: "Case Western", meta: "2 essays · 1 left", state: "work" },
  { name: "Dartmouth", meta: "3 essays · submitted", state: "done" },
  { name: "Michigan", meta: "6 essays · 4 left", state: "work" },
  { name: "Brown", meta: "2 essays · 2 left", state: "open" },
  { name: "Vanderbilt", meta: "4 essays · submitted", state: "done" },
  { name: "Rochester", meta: "3 essays · 3 left", state: "open" },
  { name: "Tufts", meta: "2 essays · 1 left", state: "work" },
  { name: "Pittsburgh", meta: "5 essays · 5 left", state: "open" },
];

const ESSAYS: Array<{
  prompt: string;
  limit: string;
  status: "Written" | "Drafting" | "Not started";
  shared?: string;
}> = [
  {
    prompt: "Describe a challenge you have faced and what it taught you.",
    limit: "250 words",
    status: "Written",
    shared: "Also asked by Duke and Case Western",
  },
  {
    prompt: "Why our school, and why now?",
    limit: "200 words",
    status: "Drafting",
    shared: "Also asked by Emory",
  },
  {
    prompt: "What will you bring to the class that nobody else will?",
    limit: "250 words",
    status: "Not started",
    shared: "Also asked by Dartmouth",
  },
  {
    prompt: "Tell us about a time you worked with someone unlike you.",
    limit: "150 words",
    status: "Not started",
  },
];

const TONE = {
  Written: "ok",
  Drafting: "warn",
  "Not started": "neutral",
} as const;

export function TrackerFrame() {
  return (
    <div
      aria-hidden="true"
      className="stamp text-foreground pointer-events-none grid grid-cols-1 overflow-hidden rounded-md bg-background text-left select-none md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"
    >
      {/* list pane */}
      <div className="border-navy-900 bg-surface md:border-r-2">
        <div className="flex items-center justify-between border-b-2 border-navy-900 px-4 py-2.5">
          <span className="font-display text-xl leading-none">My schools</span>
          <span className="kicker">11 added</span>
        </div>
        <ul>
          {SCHOOLS.map((s, i) => (
            <li
              key={s.name}
              className={`flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 ${
                i === 0 ? "bg-accent-soft" : ""
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {s.name}
                </span>
                <span className="block truncate text-xs text-muted">
                  {s.meta}
                </span>
              </span>
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  s.state === "done"
                    ? "bg-ok"
                    : s.state === "work"
                      ? "bg-warn"
                      : "bg-border-strong"
                }`}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* open pane */}
      <div className="bg-background">
        <div className="flex items-center justify-between border-b-2 border-navy-900 bg-surface px-4 py-2.5">
          <span className="font-display text-xl leading-none">
            Johns Hopkins
          </span>
          <span className="kicker">Due 1 Dec</span>
        </div>
        <div className="space-y-2.5 p-4 sm:p-5">
          {ESSAYS.map((e) => (
            <div
              key={e.prompt}
              className="rounded-lg border border-line bg-surface px-4 py-3"
            >
              <p className="text-sm leading-snug font-semibold">{e.prompt}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <Badge tone={TONE[e.status]}>{e.status}</Badge>
                <OutlineBadge>{e.limit}</OutlineBadge>
                {e.shared && <OutlineBadge>{e.shared}</OutlineBadge>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
