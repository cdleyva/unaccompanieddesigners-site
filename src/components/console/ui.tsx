import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger" | "info";

/** Primary is the single gold-filled element allowed on a screen. */
export function ConsoleButton({
  variant = "secondary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "destructive" }) {
  return (
    <button
      {...props}
      className={cn(
        "rounded-lg px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60",
        variant === "primary" && "bg-gold text-on-gold hover:bg-gold-hover active:bg-gold-pressed",
        variant === "secondary" &&
          "border-[0.5px] border-edge-strong bg-transparent text-text hover:bg-hover",
        variant === "destructive" && "bg-danger-tint text-danger hover:bg-hover",
        className,
      )}
    />
  );
}

export function ConsoleCard({
  children,
  raised = false,
  className,
}: {
  children: ReactNode;
  raised?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-[0.5px] border-edge p-4",
        raised ? "bg-raised" : "bg-surface",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Status is always a tinted block — never bare colored text. */
export function StatusPill({ tone, label }: { tone: Tone; label: string }) {
  const tones: Record<Tone, string> = {
    success: "bg-success-tint text-success",
    warning: "bg-warning-tint text-warning",
    danger: "bg-danger-tint text-danger",
    info: "bg-info-tint text-info",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-[11px] font-medium",
        tones[tone],
      )}
    >
      {label}
    </span>
  );
}

/** Dense table: 40px rows, raised header, dividers only — no zebra striping. */
export function ConsoleTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border-[0.5px] border-edge bg-surface">
      <table className="w-full border-collapse text-[13px]">
        <thead className="bg-raised">
          <tr>
            {columns.map((c) => (
              <th
                key={c}
                className="h-10 px-4 text-left text-[12px] font-medium text-text-secondary"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t-[0.5px] border-edge">
              {row.map((cell, j) => (
                <td key={j} className="h-10 px-4 text-text">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}