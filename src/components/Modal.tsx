/* Modal
 * Elevated editorial modal sheet for Book, Post-a-Job, SOS, and Rate.
 */
"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({
  open,
  onClose,
  title,
  children,
  footer
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div
        className="fixed inset-0 bg-forest-950/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl border border-ink-100 bg-white shadow-elevated sm:max-w-lg sm:rounded-3xl">
        <div className="relative flex items-center justify-between border-b border-ink-100 px-6 pb-3.5 pt-4">
          <div className="mx-auto h-1 w-9 rounded-full bg-ink-200 sm:hidden absolute left-1/2 -translate-x-1/2 top-2" />
          {title ? (
            <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink-900">{title}</h3>
          ) : (
            <span />
          )}
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-50 text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer ? (
          <div className="border-t border-ink-100 bg-ink-50 px-6 py-4">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
