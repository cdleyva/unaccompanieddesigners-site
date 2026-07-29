import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ScribbleMark, Wordmark } from "./Logo";

const nav = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products" },
  { id: "staff", label: "Staff" },
  { id: "settings", label: "Settings" },
];

export function ConsoleShell({
  title,
  email,
  onSignOut,
  children,
}: {
  title: string;
  email: string;
  onSignOut: () => void;
  children: ReactNode;
}) {
  const active = "overview";

  return (
    <div className="console-root flex min-h-screen bg-canvas text-text">
      <aside className="hidden w-56 shrink-0 border-r-[0.5px] border-edge bg-surface p-4 sm:block">
        {/* Sidebar shows the scribble mark only — the script wordmark is illegible below 180px. */}
        <div className="flex h-10 items-center px-2">
          <ScribbleMark size={28} />
        </div>
        <nav className="mt-6 space-y-1">
          {nav.map((item) => (
            <span
              key={item.id}
              className={cn(
                "block cursor-default rounded-lg px-3 py-2 text-[13px] font-medium",
                item.id === active
                  ? "bg-gold-tint text-gold"
                  : "text-text-secondary hover:bg-hover",
              )}
            >
              {item.label}
            </span>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-4 border-b-[0.5px] border-edge bg-surface px-5">
          <Wordmark width={180} />
          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] text-text-muted sm:inline">{email}</span>
            <button
              onClick={onSignOut}
              className="rounded-lg border-[0.5px] border-edge-strong px-3 py-2 text-[13px] font-medium text-text transition-colors hover:bg-hover"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">
          <h1 className="text-[20px] font-medium text-text">{title}</h1>
          {children}
        </main>
      </div>
    </div>
  );
}