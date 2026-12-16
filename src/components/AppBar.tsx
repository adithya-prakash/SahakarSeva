"use client";

/* AppBar
 * Deep Forest cooperative header with the sahakar wordmark, active persona,
 * and an Electric Citron role-switch pill.
 */
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LogOut } from "lucide-react";

export type AppBarProps = {
  role: "customer" | "worker";
  name: string;
  subtitle?: string;
  onSignOut?: () => void;
};

export function AppBar({ role, name, subtitle, onSignOut }: AppBarProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const switchTo = role === "customer" ? "worker" : "customer";

  function onSwitch() {
    startTransition(async () => {
      await fetch("/api/role", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role: switchTo })
      });
      router.refresh();
    });
  }

  return (
    <header className="bg-forest-900 text-white border-b border-white/10">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-citron-400 text-[13px] font-extrabold tracking-[-0.04em] text-forest-900 shadow-sm">
            SS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[16px] font-bold tracking-[-0.03em] leading-tight">
                SahakarSeva
              </span>
              <span className="hidden rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#9EB5A9] sm:inline-block">
                {role === "customer" ? "Customer" : "Worker"}
              </span>
            </div>
            <div className="text-[11px] text-[#9EB5A9] leading-tight">
              {subtitle ? `${name} · ${subtitle}` : name}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onSwitch}
            disabled={pending}
            className="flex items-center gap-2 rounded-full bg-citron-400 px-3.5 py-1.5 text-[12px] font-bold text-forest-900 transition hover:bg-citron-300 active:scale-[0.98] disabled:opacity-60"
            aria-label="Switch role"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-forest-900" />
            {pending
              ? "Switching…"
              : role === "customer"
              ? "Switch to Worker"
              : "Switch to Customer"}
          </button>
          {onSignOut ? (
            <button
              type="button"
              onClick={onSignOut}
              title="Switch account / Sign out"
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">Accounts</span>
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
