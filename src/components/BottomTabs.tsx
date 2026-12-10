"use client";

/* BottomTabs
 * Top horizontal pill navigation shared by Customer and Worker views.
 */
import type { ReactNode } from "react";

export type TabKey = string;

export type Tab = {
  key: TabKey;
  label: string;
  icon: ReactNode;
};

export function BottomTabs({
  tabs,
  active,
  onChange
}: {
  tabs: Tab[];
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  return (
    <nav className="flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 text-[13px] font-semibold sm:px-6">
      {tabs.map((t) => {
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 transition ${
              isActive
                ? "bg-forest-900 text-citron-400 shadow-sm"
                : "text-ink-500 hover:bg-ink-50 hover:text-ink-900"
            }`}
          >
            <span aria-hidden="true" className="text-sm leading-none">
              {t.icon}
            </span>
            <span>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
