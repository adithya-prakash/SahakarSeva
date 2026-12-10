"use client";

/* CustomerBrowse
 * Search across workers by name, skill, locality, cooperative.
 * Nod-inspired editorial layout with Deep Forest banner & responsive worker grid.
 */
import { useEffect, useMemo, useState } from "react";
import { Check, Search, Star, X } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { inr } from "@/lib/formatters";
import { TRADES } from "@/lib/fairWageFloors";
import type { WorkerCard } from "@/lib/types";

export function CustomerBrowse({ onWorker }: { onWorker: (id: string) => void }) {
  const [workers, setWorkers] = useState<WorkerCard[]>([]);
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState<string>("All");
  const [locality, setLocality] = useState<string>("All");

  useEffect(() => {
    fetch("/api/workers")
      .then((r) => r.json())
      .then((d) => setWorkers(d.workers));
  }, []);

  const localities = useMemo(
    () => Array.from(new Set(workers.map((w) => w.locality))).sort(),
    [workers]
  );

  const filtered = workers.filter((w) => {
    if (skill !== "All" && w.skill !== skill) return false;
    if (locality !== "All" && w.locality !== locality) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      if (
        !w.name.toLowerCase().includes(q) &&
        !w.skill.toLowerCase().includes(q) &&
        !w.locality.toLowerCase().includes(q) &&
        !w.cooperative.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-ink-50">
      {/* Header + Open pricing banner */}
      <div className="border-b border-ink-100 bg-white px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-[28px] font-bold tracking-[-0.035em] text-ink-900 sm:text-[34px]">
              Browse verified workers
            </h1>
            <p className="mt-1 text-[13px] text-ink-500">
              No algorithmic ranking, no surge pricing — 95% goes directly to the worker.
            </p>
          </div>
          <div className="rounded-2xl bg-forest-900 px-4 py-3 text-white shadow-card lg:max-w-sm">
            <div className="flex items-center gap-2.5 text-[12px] leading-snug">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-citron-400 text-forest-900">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span>
                <span className="font-bold text-citron-400">Open pricing:</span> workers can also
                accept jobs you post directly.
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, skill, locality, cooperative"
              className="w-full rounded-full border border-ink-200 bg-ink-50 py-2.5 pl-10 pr-4 text-[13px] text-ink-900 placeholder-ink-500 focus:border-green-700 focus:bg-white focus:outline-none"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500">
              <Search className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-ink-500">Locality</span>
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="rounded-full border border-ink-200 bg-white px-3.5 py-2 text-[12px] font-medium text-ink-700"
            >
              <option value="All">All</option>
              {localities.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            {skill !== "All" || locality !== "All" || query ? (
              <button
                onClick={() => {
                  setSkill("All");
                  setLocality("All");
                  setQuery("");
                }}
                className="text-[12px] font-semibold text-coral-500 hover:underline"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>

        {/* Skill pills */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {["All", ...TRADES].map((s) => (
            <button
              key={s}
              onClick={() => setSkill(s)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                skill === s
                  ? "border-forest-900 bg-forest-900 text-citron-400"
                  : "border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Active chips */}
        {skill !== "All" || locality !== "All" || query.trim() ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {skill !== "All" ? <Chip label={skill} onClear={() => setSkill("All")} /> : null}
            {locality !== "All" ? (
              <Chip label={locality} onClear={() => setLocality("All")} />
            ) : null}
            {query.trim() ? <Chip label={`"${query}"`} onClear={() => setQuery("")} /> : null}
          </div>
        ) : null}
      </div>

      {/* Worker Grid */}
      <div className="grid gap-3 p-5 sm:p-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-ink-100 bg-white py-12 text-center text-[13px] text-ink-500 shadow-card">
            No workers match — try clearing a filter.
          </div>
        ) : (
          filtered.map((w) => (
            <button
              key={w.id}
              onClick={() => onWorker(w.id)}
              className="flex w-full items-center gap-3.5 rounded-3xl border border-ink-100 bg-white p-4 text-left shadow-card transition hover:border-green-700/30 active:scale-[0.99]"
            >
              <Avatar name={w.name} hue={w.avatarHue} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[14px] font-bold text-ink-900">{w.name}</span>
                  <Pill tone="citron">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </Pill>
                </div>
                <div className="flex items-center gap-1 truncate text-[12px] text-ink-500">
                  <span>{w.skill} · {w.locality} ·</span>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="tabular-nums">{w.rating.toFixed(1)}</span>
                  <span>·</span>
                  <span className="tabular-nums">{w.jobsDone}</span>
                  <span>jobs</span>
                </div>
                <div className="truncate text-[11px] font-medium text-green-700">
                  {w.cooperative}
                </div>
              </div>
              <div className="text-right">
                <div className="tabular-nums text-[15px] font-bold text-ink-900">
                  {inr(w.standardRate)}
                </div>
                <div className="text-[10px] text-ink-500">per visit</div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-citron-100 py-0.5 pl-2.5 pr-1 text-[11px] font-semibold text-forest-900">
      {label}
      <button
        onClick={onClear}
        className="flex h-4 w-4 items-center justify-center rounded-full hover:bg-citron-400"
      >
        <X className="h-3 w-3" strokeWidth={2.2} />
      </button>
    </span>
  );
}
