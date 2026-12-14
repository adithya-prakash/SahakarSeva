"use client";

/* WorkerEarnings
 * This week / In escrow / Paid out / Welfare (yr) KPIs and recent payout ledger.
 */
import { useEffect, useState } from "react";
import { IndianRupee, Clock, Landmark, ShieldCheck, Check } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { SpeakButton } from "@/components/SpeakButton";
import { inr, ago, dateLine } from "@/lib/formatters";
import type { EarningView } from "@/lib/types";

export function WorkerEarnings() {
  const [earnings, setEarnings] = useState<EarningView[]>([]);

  useEffect(() => {
    fetch("/api/earnings")
      .then((r) => r.json())
      .then((d) => setEarnings(d.earnings));
  }, []);

  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - 7);

  const week = earnings
    .filter((e) => new Date(e.createdAt) >= weekStart)
    .reduce((s, e) => s + e.amount, 0);
  const escrow = earnings
    .filter((e) => e.status === "IN_ESCROW")
    .reduce((s, e) => s + e.amount, 0);
  const paid = earnings
    .filter((e) => e.status === "PAID_OUT")
    .reduce((s, e) => s + e.amount, 0);
  const welfareYr = Math.round(paid * 0.005);

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
              Earnings &amp; payouts
            </h1>
            <p className="mt-1 text-[13px] text-ink-500">
              95% of every booking is yours. The 5% that stays funds the cooperative.
            </p>
          </div>
          <SpeakButton
            variant="citron"
            label="Hear summary"
            text={`This week you earned ${week} rupees after the 95 percent split. ${escrow} rupees is in escrow, and ${paid} rupees has been paid out.`}
          />
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <KpiCard
            label="This week"
            value={inr(week)}
            hint="After 95% split"
            tone="green"
            icon={<IndianRupee className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="In escrow"
            value={inr(escrow)}
            hint="Released on completion"
            icon={<Clock className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="Paid out"
            value={inr(paid)}
            hint="Total released"
            tone="default"
            icon={<Landmark className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="Welfare (yr)"
            value={inr(welfareYr)}
            hint="Cooperative top-up"
            tone="orange"
            icon={<ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
        </div>

        <div>
          <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Recent payouts
          </div>
          <div className="divide-y divide-ink-100 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
            {earnings.length === 0 ? (
              <div className="px-5 py-8 text-center text-[13px] text-ink-500">
                No earnings yet.
              </div>
            ) : (
              earnings.map((e) => (
                <div key={e.id} className="flex items-center gap-3.5 px-5 py-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      e.status === "IN_ESCROW"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-citron-400 text-forest-900"
                    }`}
                  >
                    {e.status === "IN_ESCROW" ? (
                      <Clock className="h-4 w-4" strokeWidth={2} />
                    ) : (
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-ink-900">
                      {dateLine(e.createdAt)}
                    </div>
                    <div className="tabular-nums text-[11px] text-ink-500">
                      Gross {inr(e.gross)} · platform kept {inr(e.gross - e.amount)} (5%)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="tabular-nums text-[15px] font-bold text-ink-900">
                      {inr(e.amount)}
                    </div>
                    <div className="text-[10px] text-ink-500">{ago(e.createdAt)}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
