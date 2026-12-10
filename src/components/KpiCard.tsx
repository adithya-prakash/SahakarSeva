/* KpiCard
 * Crisp editorial metric tile with tabular numerals.
 */
import type { ReactNode } from "react";

export function KpiCard({
  label,
  value,
  hint,
  tone = "default",
  icon
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "default" | "green" | "orange" | "warn";
  icon?: ReactNode;
}) {
  const toneClass =
    tone === "green"
      ? "bg-citron-400 text-forest-900"
      : tone === "orange"
      ? "bg-coral-100 text-coral-600"
      : tone === "warn"
      ? "bg-amber-100 text-amber-800"
      : "bg-ink-50 text-ink-700";

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-card">
      <div
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${toneClass}`}
      >
        {icon ? <span>{icon}</span> : null}
        {label}
      </div>
      <div className="tabular-nums mt-2.5 text-[24px] font-bold tracking-[-0.03em] text-ink-900 leading-none">
        {value}
      </div>
      {hint ? <div className="mt-1.5 text-[11px] text-ink-500">{hint}</div> : null}
    </div>
  );
}
