/* Pill
 * Small inline status / category label using the Nod-inspired palette.
 */
import type { ReactNode } from "react";

export function Pill({
  children,
  tone = "default",
  className = ""
}: {
  children: ReactNode;
  tone?: "default" | "green" | "orange" | "warn" | "danger" | "muted" | "citron";
  className?: string;
}) {
  const toneClass =
    tone === "green"
      ? "bg-green-700 text-white"
      : tone === "citron"
      ? "bg-citron-400 text-forest-900"
      : tone === "orange"
      ? "bg-coral-500 text-white"
      : tone === "warn"
      ? "bg-amber-100 text-amber-800"
      : tone === "danger"
      ? "bg-coral-100 text-coral-600"
      : tone === "muted"
      ? "bg-ink-100 text-ink-700"
      : "bg-green-100 text-green-700";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
