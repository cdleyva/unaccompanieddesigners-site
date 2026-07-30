import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { adminSupabase, isAdminSupabaseConfigured } from "@/lib/admin-supabase";
import { consoleProducts } from "@/config/products";
import { ConsoleShell } from "@/components/console/ConsoleShell";
import { ProductConsoleTile } from "@/components/console/ProductConsoleTile";
import { ConsoleButton, ConsoleCard, ConsoleTable, StatusPill } from "@/components/console/ui";
import { Wordmark } from "@/components/console/Logo";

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
      <div className="console-root flex min-h-screen items-center justify-center bg-canvas text-[13px] text-text-muted">
        Loading…
      </div>
    );
  }

  if (!session && !(typeof window !== "undefined" && window.location.search.includes("preview"))) return <AdminLogin />;
  return <AdminDashboard email={session?.user.email ?? "preview@unaccompanieddesigners.com"} />;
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
      setError("Admin sign-in isn't connected yet. Placeholder — connect a Supabase project.");
      return;
    }
    setBusy(true);
    const { error: authError } = await adminSupabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) setError(authError.message);
  }

  const field =
    "mt-2 w-full rounded-lg border-[0.5px] border-edge bg-raised px-3 py-2 text-[13px] text-text placeholder:text-text-muted focus:outline-2 focus:outline-offset-2 focus:outline-gold";

  return (
    <div className="console-root flex min-h-screen items-center justify-center bg-canvas px-5">
      <div className="w-full max-w-sm">
        <div className="flex justify-center">
          <Wordmark width={220} />
        </div>
        <ConsoleCard className="mt-8 p-6">
          <h1 className="text-[17px] font-medium text-text">Admin sign in</h1>
          <p className="mt-1 text-[13px] text-text-secondary">
            Internal console. Authorized staff only.
          </p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label htmlFor="admin-email" className="block text-[13px] font-medium text-text">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-[13px] font-medium text-text">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
              />
            </div>
            {error ? (
              <p className="rounded-md bg-danger-tint px-3 py-2 text-[12px] text-danger">{error}</p>
            ) : null}
            <ConsoleButton type="submit" variant="primary" disabled={busy} className="w-full">
              {busy ? "Signing in…" : "Sign in"}
            </ConsoleButton>
          </form>
          {!isAdminSupabaseConfigured ? (
            <p className="mt-5 rounded-lg border-[0.5px] border-edge bg-raised p-3 text-[12px] text-text-muted">
              Placeholder — no Supabase project is connected yet. Set VITE_ADMIN_SUPABASE_URL and
              VITE_ADMIN_SUPABASE_ANON_KEY to enable sign-in.
            </p>
          ) : null}
        </ConsoleCard>
      </div>
    </div>
  );
}

function AdminDashboard({ email }: { email: string }) {
  return (
    <ConsoleShell title="Overview" email={email} onSignOut={() => adminSupabase?.auth.signOut()}>
      <p className="mt-1 text-[13px] text-text-secondary">
        Health across all products. Select a product to open its own console.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {consoleProducts.map((product) => (
          <ProductConsoleTile key={product.id} product={product} />
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-[15px] font-medium text-text">Recent activity</h2>
        <div className="mt-3">
          <ConsoleTable
            columns={["Product", "Event", "When", "Status"]}
            rows={[
              [
                "EmberWatch",
                "Escalation test completed",
                "12 min ago",
                <StatusPill key="s1" tone="success" label="Passed" />,
              ],
              [
                "Rooted & Remedied",
                "Sync latency above threshold",
                "1 h ago",
                <StatusPill key="s2" tone="warning" label="Investigating" />,
              ],
              [
                "Cornerstone",
                "Compliance export generated",
                "3 h ago",
                <StatusPill key="s3" tone="success" label="Complete" />,
              ],
              [
                "Leap and Burrow",
                "Awaiting brand palette sign-off",
                "Yesterday",
                <StatusPill key="s4" tone="info" label="Pending" />,
              ],
            ]}
          />
        </div>
      </section>
    </ConsoleShell>
  );
}
