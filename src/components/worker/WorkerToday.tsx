"use client";

/* WorkerToday
 * Editorial worker dashboard: greeting + cooperative badge, 4-tile KPI grid,
 * live job requests with auto-decline countdown, and Deep Forest active job card.
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IndianRupee, TrendingUp, Star, ShieldCheck } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { KpiCard } from "@/components/KpiCard";
import { SpeakButton } from "@/components/SpeakButton";
import { inr, ago } from "@/lib/formatters";
import type { BookingView, EarningView, RequestView } from "@/lib/types";

export function WorkerToday({
  workerName,
  cooperative,
  rating,
  onBooking
}: {
  workerName: string;
  cooperative: string;
  rating: number;
  onBooking: (id: string) => void;
}) {
  const router = useRouter();
  const [requests, setRequests] = useState<RequestView[]>([]);
  const [pendingBookings, setPendingBookings] = useState<BookingView[]>([]);
  const [active, setActive] = useState<BookingView | null>(null);
  const [earnings, setEarnings] = useState<EarningView[]>([]);

  const load = async () => {
    const [req, bk, er] = await Promise.all([
      fetch("/api/requests").then((r) => r.json()),
      fetch("/api/bookings").then((r) => r.json()),
      fetch("/api/earnings").then((r) => r.json())
    ]);
    setRequests(
      (req.requests as any[]).filter((r) => r.status === "PENDING") as RequestView[]
    );
    const allBookings = bk.bookings as BookingView[];
    setPendingBookings(allBookings.filter((b) => b.status === "BOOKED"));
    setActive(
      allBookings.find((b) => b.status === "IN_PROGRESS" || b.status === "ACCEPTED") ?? null
    );
    setEarnings(er.earnings as EarningView[]);
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 8000);
    return () => {
      clearInterval(t);
    };
  }, []);

  const firstName = workerName.split(" ")[0];
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayEarnings = earnings
    .filter((e) => new Date(e.createdAt) >= todayStart)
    .reduce((s, e) => s + e.amount, 0);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - 7);
  const weekEarnings = earnings
    .filter((e) => new Date(e.createdAt) >= weekStart)
    .reduce((s, e) => s + e.amount, 0);

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-green-700">
          <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
          {cooperative}
        </div>
        <h1 className="mt-2 text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
          Good day, {firstName}.
        </h1>
      </div>

      <div className="space-y-6 p-5 sm:p-8">
        {/* KPI Bento Grid */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <KpiCard
            label="Today"
            value={inr(todayEarnings)}
            hint="After 95% split"
            tone="green"
            icon={<IndianRupee className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="This week"
            value={inr(weekEarnings)}
            hint="After 95% split"
            tone="default"
            icon={<TrendingUp className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="Rating"
            value={
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                {rating.toFixed(1)}
              </span>
            }
            hint="Customer reviews"
            tone="default"
            icon={<Star className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
          <KpiCard
            label="Welfare"
            value="Active"
            hint="ESIC + PM-JAY"
            tone="orange"
            icon={<ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* New job requests (OpenRequests + direct BOOKED bookings) */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[14px] font-bold text-ink-900">New job requests</div>
              <span className="tabular-nums text-[11px] font-medium text-ink-500">
                {requests.length + pendingBookings.length} open
              </span>
            </div>
            {requests.length + pendingBookings.length > 0 ? (
              <div className="space-y-3">
                {pendingBookings.map((b) => (
                  <DirectBookingRequestRow
                    key={b.id}
                    booking={b}
                    onResponded={() => {
                      void load();
                      router.refresh();
                    }}
                  />
                ))}
                {requests.map((r) => (
                  <RequestRow
                    key={r.id}
                    request={r}
                    onResponded={() => {
                      void load();
                      router.refresh();
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-ink-100 bg-white p-8 text-center text-[13px] text-ink-500 shadow-card">
                No pending requests right now. New customer posts appear here automatically.
              </div>
            )}
          </div>

          {/* Active job */}
          <div className="lg:col-span-5">
            <div className="mb-3 text-[14px] font-bold text-ink-900">Active job</div>
            {active ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => onBooking(active.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onBooking(active.id);
                  }
                }}
                className="w-full cursor-pointer rounded-3xl bg-forest-900 p-5 text-left text-white shadow-elevated transition hover:bg-forest-800 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <Pill tone="citron">Active</Pill>
                  <span className="tabular-nums text-[11px] text-[#9EB5A9]">
                    {ago(active.createdAt)}
                  </span>
                </div>
                <div className="mt-3 text-[19px] font-bold tracking-[-0.02em]">
                  {active.skill} · {active.locality}
                </div>
                <div className="text-[13px] text-[#9EB5A9]">with {active.customer.name}</div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="text-[12px] text-[#9EB5A9]">
                    You earn{" "}
                    <span className="tabular-nums ml-1 text-[16px] font-bold text-white">
                      {inr(Math.round(active.amount * 0.95))}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <SpeakButton
                      variant="dark"
                      text={`Active ${active.skill} job in ${active.locality} with ${active.customer.name}. You earn ${Math.round(active.amount * 0.95)} rupees.`}
                    />
                    <span className="rounded-full bg-citron-400 px-3.5 py-1 text-[12px] font-bold text-forest-900">
                      Open →
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-ink-100 bg-white p-8 text-center text-[13px] text-ink-500 shadow-card">
                No active booking at the moment.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestRow({ request, onResponded }: { request: RequestView; onResponded: () => void }) {
  const [busy, setBusy] = useState(false);
  const createdAt = new Date(request.createdAt).getTime();
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.max(0, 270 - Math.floor((Date.now() - createdAt) / 1000))
  );

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft(Math.max(0, 270 - Math.floor((Date.now() - createdAt) / 1000)));
    }, 1000);
    return () => clearInterval(t);
  }, [createdAt]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const expiring = secondsLeft <= 30;

  async function respond(action: "accept" | "decline") {
    setBusy(true);
    await fetch(`/api/requests/${request.id}/respond`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action })
    });
    setBusy(false);
    onResponded();
  }

  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <Pill tone="citron">{request.skill}</Pill>
        <div className="flex items-center gap-2">
          <SpeakButton
            text={`New ${request.skill} job in ${request.locality} from ${request.customer.name}. Budget ${request.budget} rupees. Window ${request.window}.`}
          />
          <span
            className={`tabular-nums text-[11px] font-semibold ${
              expiring ? "text-coral-500" : "text-ink-500"
            }`}
          >
            auto-decline in {mins}:{secs.toString().padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Avatar name={request.customer.name} hue={request.customer.avatarHue} />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-bold text-ink-900">{request.customer.name}</div>
          <div className="text-[12px] text-ink-500">
            {request.locality} · {request.window}
          </div>
        </div>
        <div className="text-right">
          <div className="tabular-nums text-[16px] font-bold text-ink-900">
            {inr(request.budget)}
          </div>
          <div className="text-[10px] text-ink-500">budget</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          disabled={busy}
          onClick={() => respond("decline")}
          className="rounded-full border border-ink-200 bg-white py-2 text-[12px] font-semibold text-ink-700 transition hover:bg-ink-50 disabled:opacity-60"
        >
          Decline
        </button>
        <button
          disabled={busy}
          onClick={() => respond("accept")}
          className="rounded-full bg-green-700 py-2 text-[12px] font-semibold text-white transition hover:bg-green-600 disabled:opacity-60"
        >
          Accept job
        </button>
      </div>
    </div>
  );
}


function DirectBookingRequestRow({
  booking,
  onResponded
}: {
  booking: BookingView;
  onResponded: () => void;
}) {
  const [busy, setBusy] = useState(false);

  async function respond(action: "accept" | "cancel") {
    setBusy(true);
    await fetch(`/api/bookings/${booking.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action })
    });
    setBusy(false);
    onResponded();
  }

  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Pill tone="citron">{booking.skill}</Pill>
          <Pill tone="green">Direct gig</Pill>
        </div>
        <div className="flex items-center gap-2">
          <SpeakButton
            text={`Direct ${booking.skill} request in ${booking.locality} from ${booking.customer.name}. You earn ${Math.round(booking.amount * 0.95)} rupees.`}
          />
          <span className="tabular-nums text-[11px] font-medium text-ink-500">
            {ago(booking.createdAt)}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Avatar name={booking.customer.name} hue={booking.customer.avatarHue} />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-bold text-ink-900">{booking.customer.name}</div>
          <div className="text-[12px] text-ink-500">
            {booking.locality}
            {booking.notes ? ` · ${booking.notes}` : ""}
          </div>
        </div>
        <div className="text-right">
          <div className="tabular-nums text-[16px] font-bold text-ink-900">
            {inr(Math.round(booking.amount * 0.95))}
          </div>
          <div className="text-[10px] text-ink-500">95% payout</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          disabled={busy}
          onClick={() => respond("cancel")}
          className="rounded-full border border-ink-200 bg-white py-2 text-[12px] font-semibold text-ink-700 transition hover:bg-ink-50 disabled:opacity-60"
        >
          Decline
        </button>
        <button
          disabled={busy}
          onClick={() => respond("accept")}
          className="rounded-full bg-green-700 py-2 text-[12px] font-semibold text-white transition hover:bg-green-600 disabled:opacity-60"
        >
          Accept job
        </button>
      </div>
    </div>
  );
}
