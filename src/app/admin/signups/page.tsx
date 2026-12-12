import { revalidatePath } from "next/cache";
import type { Metadata } from "next";
import { adminSignIn, isAdminAuthed } from "@/lib/admin";
import { deleteSignup, listSignups } from "@/lib/signups";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Email sign-ups",
  robots: { index: false, follow: false },
};

async function signIn(formData: FormData) {
  "use server";
  await adminSignIn(String(formData.get("password") ?? ""));
  revalidatePath("/admin/signups");
}

async function remove(formData: FormData) {
  "use server";
  if (!(await isAdminAuthed())) return;
  const id = String(formData.get("id") ?? "");
  if (id) await deleteSignup(id);
  revalidatePath("/admin/signups");
}

const fmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/New_York",
});

export default async function AdminSignupsPage() {
  if (!process.env.ADMIN_PASSWORD) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-warn/30 bg-warn-soft p-6 text-warn">
        <h1 className="text-lg font-semibold">Sign-ups page is not set up</h1>
        <p className="mt-2 text-sm leading-relaxed">
          Set an <code>ADMIN_PASSWORD</code> environment variable in Vercel,
          then redeploy.
        </p>
      </div>
    );
  }

  if (!(await isAdminAuthed())) {
    return (
      <form
        action={signIn}
        className="mx-auto max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-6"
      >
        <h1 className="text-lg font-semibold">Email sign-ups</h1>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent hover:bg-accent-hover"
        >
          Open
        </button>
      </form>
    );
  }

  const signups = await listSignups();
  const people = new Set(signups.map((s) => s.email)).size;

  // Schools with the most people waiting, so it is obvious whose prompts to
  // chase first when a cycle opens.
  const bySchool = new Map<string, { name: string; n: number }>();
  for (const s of signups) {
    const entry = bySchool.get(s.schoolSlug) ?? {
      name: s.schoolName ?? s.schoolSlug,
      n: 0,
    };
    entry.n += 1;
    bySchool.set(s.schoolSlug, entry);
  }
  const top = [...bySchool.values()].sort((a, b) => b.n - a.n).slice(0, 10);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          Email sign-ups
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          People who asked for one email when a school&apos;s next-cycle
          prompts are added: {signups.length}{" "}
          {signups.length === 1 ? "request" : "requests"} from {people}{" "}
          {people === 1 ? "person" : "people"}, newest first. Times are
          Eastern. The promise made to them is one email about that school and
          nothing else.
        </p>
        <nav className="mt-2 flex gap-4 text-sm font-medium">
          <a
            href="/admin/users"
            className="text-accent underline underline-offset-2 hover:no-underline"
          >
            Accounts &rarr;
          </a>
          <a
            href="/admin/submissions"
            className="text-accent underline underline-offset-2 hover:no-underline"
          >
            Submissions &rarr;
          </a>
        </nav>
      </header>

      {top.length > 0 && (
        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="text-sm font-semibold">Most requested schools</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {top.map((t) => (
              <li key={t.name} className="flex justify-between gap-4">
                <span>{t.name}</span>
                <span className="font-mono">{t.n}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {signups.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No sign-ups yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">School</th>
                <th scope="col" className="px-4 py-3 font-medium">Cycle</th>
                <th scope="col" className="px-4 py-3 font-medium">Asked</th>
                <th scope="col" className="px-4 py-3 font-medium">
                  <span className="sr-only">Remove</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {signups.map((s) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-mono">{s.email}</td>
                  <td className="px-4 py-3">{s.schoolName ?? s.schoolSlug}</td>
                  <td className="whitespace-nowrap px-4 py-3">{s.cycleYear}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {fmt.format(s.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <form action={remove}>
                      <input type="hidden" name="id" value={s.id} />
                      <button
                        type="submit"
                        className="text-xs font-medium text-danger underline underline-offset-2 hover:no-underline"
                      >
                        Remove
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
