"use client";

import { useRef, useState } from "react";
import { Loader2, Square, Volume2 } from "lucide-react";

// Client-side cache prevents duplicate network calls for the same spoken text
const clientAudioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;
let stopActiveCallback: (() => void) | null = null;

export function SpeakButton({
  text,
  label = "Listen",
  variant = "light",
  className = ""
}: {
  text: string;
  label?: string;
  variant?: "light" | "dark" | "citron";
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "playing" | "error">("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  async function handleClick(e: React.MouseEvent) {
    e.stopPropagation();

    if (status === "playing" && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setStatus("idle");
      return;
    }

    if (status === "loading") return;

    // Stop any other playing SpeakButton
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      stopActiveCallback?.();
    }

    try {
      let url = clientAudioCache.get(text);
      if (!url) {
        setStatus("loading");
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text })
        });
        if (!res.ok) {
          throw new Error("TTS failed");
        }
        const blob = await res.blob();
        url = URL.createObjectURL(blob);
        clientAudioCache.set(text, url);
      }

      const audio = new Audio(url);
      audioRef.current = audio;
      activeAudio = audio;
      stopActiveCallback = () => setStatus("idle");

      audio.onended = () => {
        setStatus("idle");
        if (activeAudio === audio) {
          activeAudio = null;
          stopActiveCallback = null;
        }
      };
      audio.onerror = () => {
        setStatus("error");
      };

      setStatus("playing");
      await audio.play();
    } catch {
      setStatus("error");
    }
  }

  const variantClasses =
    variant === "dark"
      ? "bg-white/10 text-citron-400 hover:bg-white/20 border border-white/15"
      : variant === "citron"
      ? "bg-citron-400 text-forest-900 hover:bg-citron-300"
      : "bg-ink-50 text-ink-700 hover:bg-ink-100 border border-ink-200";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={status === "playing" ? "Stop audio" : label}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition active:scale-95 ${variantClasses} ${className}`}
    >
      {status === "loading" ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : status === "playing" ? (
        <Square className="h-3 w-3 fill-current" />
      ) : (
        <Volume2 className="h-3.5 w-3.5" strokeWidth={2} />
      )}
      <span>
        {status === "loading"
          ? "Loading…"
          : status === "playing"
          ? "Stop"
          : status === "error"
          ? "Retry"
          : label}
      </span>
    </button>
  );
}
