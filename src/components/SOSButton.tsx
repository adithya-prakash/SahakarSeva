/* SOSButton
 * Shield icon button used on active-job cards (both customer and worker sides).
 */
"use client";

import { ShieldAlert } from "lucide-react";

export function SOSButton({ onTrigger }: { onTrigger: () => void }) {
  return (
    <button
      onClick={onTrigger}
      aria-label="Safety & SOS"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-500 text-white shadow-md transition hover:bg-coral-600 active:scale-95"
    >
      <ShieldAlert className="h-5 w-5" strokeWidth={2} />
    </button>
  );
}
