"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Mic, Send, Square } from "lucide-react";
import { inr } from "@/lib/formatters";

type VoiceBookResult = {
  transcript: string;
  booking: { id: string; skill: string; locality: string; amount: number };
  worker: { name: string; cooperative: string };
  split: { worker: number; platform: number };
};

const MAX_RECORDING_MS = 45000;

export function VoiceBookCard({
  onBooked
}: {
  onBooked: (bookingId: string) => void;
}) {
  const router = useRouter();
  const [recording, setRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VoiceBookResult | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function startRecording() {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (timerRef.current) clearTimeout(timerRef.current);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        await submitAudio(blob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);

      // Cap recording at 45s to keep Fish Audio ASR credit usage low
      timerRef.current = setTimeout(() => {
        if (recorder.state === "recording") {
          recorder.stop();
          setRecording(false);
        }
      }, MAX_RECORDING_MS);
    } catch {
      setError("Microphone access denied or unavailable. You can type your issue below.");
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  }

  async function submitAudio(blob: Blob) {
    setProcessing(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("audio", blob, "issue.webm");
      const res = await fetch("/api/voice-book", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not process voice booking.");
      setResult(data as VoiceBookResult);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Voice booking failed.");
    } finally {
      setProcessing(false);
    }
  }

  async function submitText(e?: React.FormEvent) {
    e?.preventDefault();
    if (!textInput.trim() || processing) return;
    setProcessing(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/voice-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: textInput.trim() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not create booking.");
      setResult(data as VoiceBookResult);
      setTextInput("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-citron-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest-900">
            Voice Auto-Book · Any Language
          </span>
          <h2 className="mt-2 text-[17px] font-bold tracking-[-0.02em] text-ink-900">
            Describe your issue — we&apos;ll book the right worker
          </h2>
          <p className="mt-0.5 text-[12px] text-ink-500">
            Speak in English, ಕನ್ನಡ (Kannada), or हिन्दी (Hindi). Fish Audio transcribes and
            matches a verified specialist automatically.
          </p>
        </div>

        <button
          type="button"
          disabled={processing}
          onClick={recording ? stopRecording : startRecording}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold transition active:scale-95 disabled:opacity-60 ${
            recording
              ? "bg-coral-500 text-white animate-pulse"
              : "bg-forest-900 text-citron-400 hover:bg-forest-800"
          }`}
        >
          {processing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Booking…
            </>
          ) : recording ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop &amp; Book
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" strokeWidth={2} />
              Speak issue
            </>
          )}
        </button>
      </div>

      {/* Text fallback / quick test input */}
      <form onSubmit={submitText} className="mt-4 flex items-center gap-2">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Or type your issue in any language (e.g. bathroom tap leaking in Koramangala)…"
          className="flex-1 rounded-full border border-ink-200 bg-ink-50 px-4 py-2 text-[12px] text-ink-900 placeholder-ink-500 focus:border-green-700 focus:bg-white focus:outline-none"
        />
        <button
          type="button"
          onClick={() => void submitText()}
          disabled={processing || !textInput.trim()}
          aria-label="Auto-book from text"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-700 text-white transition hover:bg-green-600 disabled:opacity-40"
        >
          <Send className="h-4 w-4" strokeWidth={2} />
        </button>
      </form>

      {error ? (
        <div className="mt-3 rounded-2xl bg-coral-100 px-3.5 py-2 text-[12px] font-medium text-coral-600">
          {error}
        </div>
      ) : null}

      {result ? (
        <div className="mt-4 rounded-2xl border border-green-700/20 bg-green-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" strokeWidth={2.2} />
              <div>
                <div className="text-[13px] font-bold text-ink-900">
                  Booked {result.booking.skill} in {result.booking.locality}
                </div>
                <div className="mt-0.5 text-[11px] text-ink-600">
                  Recognized: &ldquo;{result.transcript}&rdquo;
                </div>
                <div className="mt-1 text-[11px] text-ink-700">
                  Assigned to <span className="font-semibold">{result.worker.name}</span> ·{" "}
                  <span className="tabular-nums font-semibold">
                    {inr(result.booking.amount)}
                  </span>{" "}
                  ({inr(result.split.worker)} to worker)
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onBooked(result.booking.id)}
              className="shrink-0 rounded-full bg-forest-900 px-3.5 py-1.5 text-[11px] font-bold text-citron-400 transition hover:bg-forest-800"
            >
              Open booking →
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
