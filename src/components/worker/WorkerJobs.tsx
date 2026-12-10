"use client";

/* WorkerJobs
 * Active + completed-this-week list in the Nod editorial style.
 */
import { useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { inr, ago } from "@/lib/formatters";
import type { BookingView } from "@/lib/types";

export function WorkerJobs({ onOpen }: { onOpen: (id: string) => void }) {
  const [bookings, setBookings] = useState<BookingView[]>([]);

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => setBookings(d.bookings));
  }, []);

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const active = bookings.filter(
    (b) => b.status === "BOOKED" || b.status === "ACCEPTED" || b.status === "IN_PROGRESS"
  );
  const completed = bookings.filter(
    (b) => b.status === "COMPLETED" && new Date(b.completedAt ?? b.createdAt) >= weekAgo
  );

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <h1 className="text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
          Your jobs
        </h1>
        <p className="mt-1 text-[13px] text-ink-500">
          Active bookings and the last 7 days of completed cooperative work.
        </p>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-2">
        <Section title={`Active (${active.length})`}>
          {active.length === 0 ? (
            <div className="px-5 py-8 text-center text-[13px] text-ink-500">
              No active jobs. New requests appear in Today.
            </div>
          ) : (
            active.map((b) => <Row key={b.id} booking={b} onOpen={onOpen} />)
          )}
        </Section>

        <Section title={`Completed this week (${completed.length})`}>
          {completed.length === 0 ? (
            <div className="px-5 py-8 text-center text-[13px] text-ink-500">
              No completed jobs in the last 7 days.
            </div>
          ) : (
            completed.map((b) => <Row key={b.id} booking={b} onOpen={onOpen} />)
          )}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-ink-500">
        {title}
      </div>
      <div className="divide-y divide-ink-100 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
        {children}
      </div>
    </div>
  );
}

function Row({ booking, onOpen }: { booking: BookingView; onOpen: (id: string) => void }) {
  return (
    <button
      onClick={() => onOpen(booking.id)}
      className="flex w-full items-center gap-3.5 px-5 py-4 text-left transition hover:bg-ink-50/70"
    >
      <Avatar name={booking.customer.name} hue={booking.customer.avatarHue} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-bold text-ink-900">
          {booking.skill} · {booking.locality}
        </div>
        <div className="truncate text-[12px] text-ink-500">
          {booking.customer.name} · {ago(booking.createdAt)}
        </div>
      </div>
      <div className="text-right">
        <Pill tone={pillFor(booking.status)}>{booking.status.replace("_", " ")}</Pill>
        <div className="tabular-nums mt-1.5 text-[13px] font-bold text-green-700">
          {inr(Math.round(booking.amount * 0.95))}
        </div>
      </div>
    </button>
  );
}

function pillFor(s: string): "green" | "orange" | "warn" | "muted" | "danger" | "citron" {
  if (s === "BOOKED") return "muted";
  if (s === "ACCEPTED") return "citron";
  if (s === "IN_PROGRESS") return "orange";
  if (s === "COMPLETED") return "green";
  return "danger";
}
