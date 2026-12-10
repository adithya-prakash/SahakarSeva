"use client";

/* CustomerBookings
 * The customer's booking list in the Nod editorial style.
 */
import { useEffect, useState } from "react";
import { Pill } from "@/components/Pill";
import { inr, ago } from "@/lib/formatters";
import type { BookingView } from "@/lib/types";

export function CustomerBookings({ onOpen }: { onOpen: (id: string) => void }) {
  const [bookings, setBookings] = useState<BookingView[]>([]);

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => setBookings(d.bookings));
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <h1 className="text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
          Your bookings
        </h1>
        <p className="mt-1 text-[13px] text-ink-500">
          Payments held in cooperative escrow until you confirm completion.
        </p>
      </div>

      <div className="grid gap-3 p-5 sm:p-8 md:grid-cols-2">
        {bookings.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-ink-100 bg-white py-12 text-center text-[13px] text-ink-500 shadow-card">
            No bookings yet — head to Browse to find a worker.
          </div>
        ) : (
          bookings.map((b) => (
            <button
              key={b.id}
              onClick={() => onOpen(b.id)}
              className="w-full rounded-3xl border border-ink-100 bg-white p-5 text-left shadow-card transition hover:border-green-700/30 active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <Pill tone={pillFor(b.status)}>{b.status.replace("_", " ")}</Pill>
                <span className="tabular-nums text-[11px] text-ink-500">{ago(b.createdAt)}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-bold text-ink-900">
                    {b.skill} · {b.locality}
                  </div>
                  <div className="truncate text-[12px] text-ink-500">with {b.worker.name}</div>
                </div>
                <div className="text-right">
                  <div className="tabular-nums text-[17px] font-bold text-ink-900">
                    {inr(b.amount)}
                  </div>
                  <div className="text-[10px] text-ink-500">you paid</div>
                </div>
              </div>
              <div className="mt-3 border-t border-ink-100 pt-2.5 text-[11px] text-ink-500">
                Worker earns{" "}
                <span className="tabular-nums font-semibold text-ink-900">
                  {inr(Math.round(b.amount * 0.95))}
                </span>{" "}
                · <span className="font-bold text-green-700">95%</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

function pillFor(s: string): "green" | "orange" | "warn" | "muted" | "danger" | "citron" {
  if (s === "BOOKED") return "muted";
  if (s === "ACCEPTED") return "citron";
  if (s === "IN_PROGRESS") return "orange";
  if (s === "COMPLETED") return "green";
  return "danger";
}
