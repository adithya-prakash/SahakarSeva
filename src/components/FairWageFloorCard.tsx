/* FairWageFloorCard
 * Electric Citron policy callout explaining the cooperative fair-wage floor.
 */
import { inr } from "@/lib/formatters";

export function FairWageFloorCard({
  floor,
  society
}: {
  floor: number;
  society: string;
}) {
  return (
    <div className="rounded-3xl bg-citron-400 p-5 text-ink-900 shadow-card">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-bold uppercase tracking-wider text-forest-900">
          Fair-wage floor
        </div>
        <span className="rounded-full bg-forest-900 px-2.5 py-0.5 text-[10px] font-semibold text-citron-400">
          per visit
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="tabular-nums text-[32px] font-bold tracking-[-0.04em] text-forest-900 leading-none">
          {inr(floor)}
        </div>
        <div className="text-[12px] font-medium text-forest-900/75">minimum</div>
      </div>
      <div className="mt-2.5 text-[12px] leading-snug text-forest-900/85">
        Set by <span className="font-bold text-forest-900">{society}</span> — the
        worker&apos;s own primary cooperative society, not the platform. No bid below
        this is allowed.
      </div>
    </div>
  );
}
