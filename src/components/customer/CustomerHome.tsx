"use client";

/* CustomerHome
 * Editorial cooperative dashboard for customers: greeting + search, live
 * booking in Deep Forest, Post-a-Job / Browse CTAs, trade categories,
 * trusted workers, and the Citron monthly impact card.
 */
import { useEffect, useState } from "react";
import {
  Zap,
  Wrench,
  Hammer,
  Paintbrush,
  Home,
  Car,
  Leaf,
  Sparkles,
  Search,
  FilePlus2,
  Check,
  Star
} from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { VoiceBookCard } from "@/components/customer/VoiceBookCard";
import { TRADES } from "@/lib/fairWageFloors";
import { inr } from "@/lib/formatters";
import type { BookingView, WorkerCard } from "@/lib/types";

const CATEGORIES = TRADES.map((skill) => ({ skill, icon: iconFor(skill) }));

function iconFor(skill: string) {
  const cls = "h-5 w-5 text-forest-900";
  return (
    {
      Electrician: <Zap className={cls} strokeWidth={1.8} />,
      Plumber: <Wrench className={cls} strokeWidth={1.8} />,
      Carpenter: <Hammer className={cls} strokeWidth={1.8} />,
      Painter: <Paintbrush className={cls} strokeWidth={1.8} />,
      "Domestic Help": <Home className={cls} strokeWidth={1.8} />,
      Driver: <Car className={cls} strokeWidth={1.8} />,
      Gardener: <Leaf className={cls} strokeWidth={1.8} />,
      Cleaner: <Sparkles className={cls} strokeWidth={1.8} />
    }[skill] ?? <Wrench className={cls} strokeWidth={1.8} />
  );
}

export function CustomerHome({
  customerName,
  onBrowse,
  onPostJob,
  onWorker,
  onBooking
}: {
  customerName: string;
  onBrowse: () => void;
  onPostJob: () => void;
  onWorker: (id: string) => void;
  onBooking: (id: string) => void;
}) {
  const [active, setActive] = useState<BookingView | null>(null);
  const [openJobsCount, setOpenJobsCount] = useState(0);
  const [trusted, setTrusted] = useState<WorkerCard[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [bookings, requests, workers] = await Promise.all([
        fetch("/api/bookings").then((r) => r.json()),
        fetch("/api/requests").then((r) => r.json()),
        fetch("/api/workers").then((r) => r.json())
      ]);
      if (cancelled) return;
      const live = (bookings.bookings as BookingView[]).find(
        (b) => b.status === "IN_PROGRESS" || b.status === "ACCEPTED" || b.status === "BOOKED"
      );
      setActive(live ?? null);
      setOpenJobsCount(
        (requests.requests as unknown[]).filter((r: any) => r.status === "PENDING").length
      );
      setTrusted((workers.workers as WorkerCard[]).slice(0, 3));
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const firstName = customerName.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      {/* Editorial Header + Search */}
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-green-700">
              {greeting}
            </div>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
              {firstName}, book with a nod.
            </h1>
          </div>
          <div className="relative w-full md:max-w-sm">
            <input
              type="text"
              placeholder="Search a service, worker, or locality"
              onFocus={onBrowse}
              readOnly
              className="w-full cursor-pointer rounded-full border border-ink-200 bg-ink-50 py-2.5 pl-10 pr-4 text-[13px] text-ink-700 placeholder-ink-500 transition hover:border-ink-300"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500">
              <Search className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
        {/* Left Column: Live Booking + CTAs + Categories */}
        <div className="space-y-6 lg:col-span-7">
          {active ? (
            <div className="rounded-3xl bg-forest-900 p-5 text-white shadow-elevated sm:p-6">
              <div className="flex items-center justify-between">
                <Pill tone="citron">Live booking</Pill>
                <Pill tone="muted" className="!bg-white/10 !text-white">
                  {active.status.replace("_", " ")}
                </Pill>
              </div>
              <div className="mt-3 text-[20px] font-bold tracking-[-0.02em]">
                {active.skill} · {active.locality}
              </div>
              <div className="text-[13px] text-[#9EB5A9]">with {active.worker.name}</div>
              <div className="mt-4">
                <MapPlaceholder
                  etaMinutes={active.etaMinutes}
                  height={148}
                  locality={active.locality}
                  workerName={active.worker.name}
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="text-[13px] text-[#9EB5A9]">
                  Total in escrow{" "}
                  <span className="tabular-nums ml-1 text-[16px] font-bold text-white">
                    {inr(active.amount)}
                  </span>
                </div>
                <button
                  onClick={() => onBooking(active.id)}
                  className="rounded-full bg-citron-400 px-5 py-2 text-[13px] font-bold text-forest-900 transition hover:bg-citron-300"
                >
                  Open booking →
                </button>
              </div>
            </div>
          ) : null}

          {/* Voice Auto-Book Card */}
          <VoiceBookCard onBooked={(id) => onBooking(id)} />

          {/* Primary Action Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={onPostJob}
              className="rounded-3xl bg-citron-400 p-5 text-left text-ink-900 shadow-card transition hover:bg-citron-500 active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <FilePlus2 className="h-5 w-5 text-forest-900" strokeWidth={1.9} />
                <span className="rounded-full bg-forest-900 px-2.5 py-0.5 text-[10px] font-bold text-citron-400">
                  Open bid
                </span>
              </div>
              <div className="mt-3 text-[17px] font-bold tracking-[-0.02em]">Post a job</div>
              <div className="mt-0.5 text-[12px] text-forest-900/80">
                Set your window &amp; verified workers accept
              </div>
            </button>

            <button
              onClick={onBrowse}
              className="rounded-3xl bg-green-700 p-5 text-left text-white shadow-card transition hover:bg-green-600 active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <Search className="h-5 w-5 text-white" strokeWidth={1.9} />
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  8 trades
                </span>
              </div>
              <div className="mt-3 text-[17px] font-bold tracking-[-0.02em]">Browse workers</div>
              <div className="mt-0.5 text-[12px] text-white/80">
                Pick a cooperative-verified specialist
              </div>
            </button>
          </div>

          {/* Categories */}
          <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[14px] font-bold tracking-[-0.01em] text-ink-900">
                Browse by trade
              </div>
              <button
                onClick={onBrowse}
                className="text-[12px] font-semibold text-green-700 hover:underline"
              >
                See all →
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.skill}
                  onClick={onBrowse}
                  className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-ink-100 bg-ink-50/70 p-2 transition hover:border-green-700/30 hover:bg-green-50 active:scale-95"
                >
                  <span className="text-2xl">{c.icon}</span>
                  <span className="mt-1.5 text-center text-[11px] font-medium leading-tight text-ink-700">
                    {c.skill}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Open Jobs + Trusted Workers + Impact Card */}
        <div className="space-y-6 lg:col-span-5">
          {openJobsCount > 0 ? (
            <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <Pill tone="green">Open job</Pill>
                <span className="tabular-nums text-[11px] font-semibold text-ink-500">
                  {openJobsCount} pending
                </span>
              </div>
              <div className="mt-3 text-[15px] font-bold text-ink-900">
                Your job post is live — workers can accept any time.
              </div>
              <button
                onClick={onPostJob}
                className="mt-3 text-[12px] font-semibold text-green-700 hover:underline"
              >
                View / post another →
              </button>
            </div>
          ) : null}

          {/* Trusted workers near you */}
          {trusted.length > 0 ? (
            <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[14px] font-bold text-ink-900">
                  Trusted workers near you
                </div>
                <span className="text-[11px] font-medium text-ink-500">4-layer verified</span>
              </div>
              <div className="space-y-2.5">
                {trusted.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => onWorker(w.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50/50 p-3 text-left transition hover:border-green-700/30 hover:bg-white active:scale-[0.99]"
                  >
                    <Avatar name={w.name} hue={w.avatarHue} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-bold text-ink-900">
                          {w.name}
                        </span>
                        <Pill tone="citron">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </Pill>
                      </div>
                      <div className="flex items-center gap-1 truncate text-[11px] text-ink-500">
                        <span>{w.skill} · {w.locality} ·</span>
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="tabular-nums">{w.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="tabular-nums text-[13px] font-bold text-ink-900">
                        {inr(w.standardRate)}
                      </div>
                      <div className="text-[10px] text-ink-500">per visit</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Monthly Impact Card */}
          <div className="rounded-3xl bg-citron-100 border border-citron-400 p-5 text-ink-900">
            <div className="text-[11px] font-bold uppercase tracking-wider text-forest-900">
              Your cooperative impact
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <div className="tabular-nums text-[32px] font-bold tracking-[-0.04em] text-forest-900 leading-none">
                ₹420
              </div>
              <div className="text-[12px] font-medium text-forest-900/80">
                extra paid directly to workers
              </div>
            </div>
            <div className="mt-2 text-[12px] leading-snug text-forest-900/80">
              vs. the same bookings on a 25% commission platform. Owned by the
              cooperatives, not by investors.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
