import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getFloor, splitEarnings } from "@/lib/fairWageFloors";
import { readSession } from "@/lib/session";
import { extractBookingIntent } from "@/lib/voiceIntent";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const s = readSession();
    const contentType = req.headers.get("content-type") || "";
    let transcript = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const audio = formData.get("audio");
      const fallbackText = formData.get("transcript");

      if (typeof fallbackText === "string" && fallbackText.trim()) {
        transcript = fallbackText.trim();
      } else if (audio instanceof Blob && audio.size > 0) {
        const apiKey = process.env.FISH_API_KEY;
        if (!apiKey) {
          return NextResponse.json(
            { error: "FISH_API_KEY is not configured in .env" },
            { status: 500 }
          );
        }

        const asrForm = new FormData();
        asrForm.append("audio", audio, "issue.webm");
        asrForm.append("ignore_timestamps", "true");

        const asrRes = await fetch("https://api.fish.audio/v1/asr", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            model: process.env.FISH_ASR_MODEL || "transcribe-2-pro"
          },
          body: asrForm
        });

        if (!asrRes.ok) {
          const detail = await asrRes.text().catch(() => "");
          return NextResponse.json(
            { error: "Fish Audio ASR failed", status: asrRes.status, detail },
            { status: asrRes.status }
          );
        }

        const asrJson = (await asrRes.json()) as { text?: string };
        transcript = (asrJson.text ?? "").trim();
      }
    } else {
      const body = (await req.json().catch(() => null)) as { transcript?: string } | null;
      transcript = typeof body?.transcript === "string" ? body.transcript.trim() : "";
    }

    if (!transcript) {
      return NextResponse.json(
        { error: "No speech or text was detected. Please try again." },
        { status: 400 }
      );
    }

    const intent = extractBookingIntent(transcript);

    // Find best verified worker for the detected trade (prefer matching locality)
    const candidates = await prisma.worker.findMany({
      where: { skill: intent.skill },
      orderBy: [{ rating: "desc" }, { jobsDone: "desc" }]
    });

    const allWorkers =
      candidates.length > 0
        ? candidates
        : await prisma.worker.findMany({ orderBy: [{ rating: "desc" }] });

    const matchedWorker =
      allWorkers.find((w) => w.locality.toLowerCase() === intent.locality.toLowerCase()) ??
      allWorkers[0];

    if (!matchedWorker) {
      return NextResponse.json({ error: "No workers available right now." }, { status: 404 });
    }

    const floor = getFloor(intent.skill);
    const amount = Math.max(intent.budget ?? matchedWorker.standardRate, floor);
    const split = splitEarnings(amount);

    const booking = await prisma.booking.create({
      data: {
        customerId: s.customerId,
        workerId: matchedWorker.id,
        skill: intent.skill,
        locality: intent.locality,
        amount,
        offer: intent.budget ?? matchedWorker.standardRate,
        notes: `Voice booking: "${intent.notes}"`,
        status: "BOOKED",
        etaMinutes: 18,
        inEscrow: true
      }
    });

    await prisma.earning.create({
      data: {
        workerId: matchedWorker.id,
        amount: split.worker,
        gross: amount,
        status: "IN_ESCROW",
        bookingId: booking.id
      }
    });

    return NextResponse.json({
      transcript,
      extracted: intent,
      booking,
      worker: {
        id: matchedWorker.id,
        name: matchedWorker.name,
        skill: matchedWorker.skill,
        locality: matchedWorker.locality,
        cooperative: matchedWorker.cooperative,
        rating: matchedWorker.rating
      },
      split
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Voice booking failed" },
      { status: 500 }
    );
  }
}
