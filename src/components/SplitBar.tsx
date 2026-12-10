/* SplitBar
 * The 95 / 5 split visualisation with tabular numerals.
 */
import { inr } from "@/lib/formatters";
import { splitEarnings } from "@/lib/fairWageFloors";

export function SplitBar({
  amount,
  showLabels = true,
  height = 10
}: {
  amount: number;
  showLabels?: boolean;
  height?: number;
}) {
  const { worker, platform } = splitEarnings(amount);
  const workerPct = amount > 0 ? (worker / amount) * 100 : 95;
  return (
    <div className="w-full">
      <div
        className="flex w-full overflow-hidden rounded-full bg-ink-100"
        style={{ height }}
      >
        <div
          className="bg-green-700 transition-[width] duration-200"
          style={{ width: `${workerPct}%` }}
        />
        <div
          className="bg-coral-500 transition-[width] duration-200"
          style={{ width: `${100 - workerPct}%` }}
        />
      </div>
      {showLabels ? (
        <div className="mt-2.5 flex items-center justify-between text-[12px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-700" />
            <span className="tabular-nums font-semibold text-ink-900">
              Worker {inr(worker)}
            </span>
            <span className="tabular-nums text-ink-500">· 95%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-coral-500" />
            <span className="tabular-nums font-semibold text-ink-900">
              Platform {inr(platform)}
            </span>
            <span className="tabular-nums text-ink-500">· 5%</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
