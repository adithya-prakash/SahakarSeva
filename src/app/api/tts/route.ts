import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { promises as fs } from "fs";
import path from "path";

const MAX_TEXT_LENGTH = 400;
const CACHE_DIR = path.join(process.cwd(), ".tts-cache");
const memoryCache = new Map<string, Buffer>();

export async function POST(request: Request) {
  try {
    const apiKey = process.env.FISH_API_KEY;
    const model = process.env.FISH_TTS_MODEL || "s3-pro-free";

    if (!apiKey) {
      return NextResponse.json(
        { error: "FISH_API_KEY is not configured in .env" },
        { status: 500 }
      );
    }

    const body = (await request.json().catch(() => null)) as { text?: unknown } | null;
    const rawText = typeof body?.text === "string" ? body.text.trim() : "";

    if (!rawText) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    // Cap text length to keep Fish Audio credit usage minimal and predictable
    const text = rawText.slice(0, MAX_TEXT_LENGTH);
    const cacheKey = createHash("sha256").update(`${model}:${text}`).digest("hex");

    // 1. Check in-memory cache
    const memHit = memoryCache.get(cacheKey);
    if (memHit) {
      return new NextResponse(new Uint8Array(memHit), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "X-TTS-Cache": "MEMORY",
          "Cache-Control": "public, max-age=86400"
        }
      });
    }

    // 2. Check disk cache so repeat plays across restarts cost $0
    const diskPath = path.join(CACHE_DIR, `${cacheKey}.mp3`);
    try {
      const diskHit = await fs.readFile(diskPath);
      memoryCache.set(cacheKey, diskHit);
      return new NextResponse(new Uint8Array(diskHit), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "X-TTS-Cache": "DISK",
          "Cache-Control": "public, max-age=86400"
        }
      });
    } catch {
      // Cache miss — proceed to Fish Audio API
    }

    const upstream = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        model
      },
      body: JSON.stringify({ text })
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      return NextResponse.json(
        { error: "Fish Audio TTS request failed", status: upstream.status, detail },
        { status: upstream.status }
      );
    }

    const arrayBuffer = await upstream.arrayBuffer();
    const audioBuffer = Buffer.from(arrayBuffer);

    // Save to both memory and disk cache
    memoryCache.set(cacheKey, audioBuffer);
    await fs.mkdir(CACHE_DIR, { recursive: true });
    await fs.writeFile(diskPath, audioBuffer).catch(() => {});

    return new NextResponse(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "X-TTS-Cache": "MISS",
        "Cache-Control": "public, max-age=86400"
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected TTS error" },
      { status: 500 }
    );
  }
}
