import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { adminSupabase, isAdminSupabaseConfigured } from "@/lib/admin-supabase";
import { studio } from "@/config/studio";

// Hidden route: never linked from public navigation, and kept out of search results.
export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin — Unaccompanied Designers" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!adminSupabase);

  useEffect(() => {
    if (!adminSupabase) return;
    let active = true;
    adminSupabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = adminSupabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!session) return <AdminLogin />;
  return <AdminDashboard email={session.user.email ?? "Signed in"} />;
}

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!adminSupabase) {
      setError("Admin sign-in isn't connected yet. PLACEHOLDER — connect a Supabase project.");
      return;
    }
    setBusy(true);
    const { error: authError } = await adminSupabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) setError(authError.message);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="w-full max-w-sm">
        <p className="text-center text-sm font-semibold tracking-tight text-foreground">
          {studio.name}
        </p>
        <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-soft">
          <h1 className="text-lg text-foreground">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Internal console. Authorized users only.</p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-foreground"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              />
            </div>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
          {!isAdminSupabaseConfigured ? (
            <p className="mt-5 rounded-lg border border-border bg-secondary p-3 text-xs text-muted-foreground">
              PLACEHOLDER — no Supabase project is connected yet. Set
              VITE_ADMIN_SUPABASE_URL and VITE_ADMIN_SUPABASE_ANON_KEY to enable sign-in.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ email }: { email: string }) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 shrink-0 border-r border-border bg-card p-5 sm:block">
        <p className="text-sm font-semibold text-foreground">{studio.name}</p>
        <nav className="mt-6">
          <span className="block rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-foreground">
            Overview
          </span>
        </nav>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-5">
          <span className="text-sm text-muted-foreground">{email}</span>
          <button
            onClick={() => adminSupabase?.auth.signOut()}
            className="rounded-xl border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Sign out
          </button>
        </header>
        <main className="flex flex-1 items-center justify-center p-8">
          <div className="rounded-xl border border-border bg-card p-10 text-center shadow-soft">
            <h1 className="text-xl text-foreground">Admin console — coming soon</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This is the shell for the studio's internal tools.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}