import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import {
  DEFAULT_CUSTOMER_ID,
  DEFAULT_WORKER_ID,
  SESSION_COOKIE,
  encodeSession,
  readSession,
  type Role
} from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const [customers, workers] = await Promise.all([
    prisma.customer.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, phone: true, email: true }
    }),
    prisma.worker.findMany({
      orderBy: { joinedAt: "desc" },
      select: { id: true, name: true, phone: true, skill: true, locality: true }
    })
  ]);
  return NextResponse.json({ customers, workers });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      mode: "login" | "signup";
      role: Role;
      fullName?: string;
      identity?: string;
      accountId?: string;
      skill?: string;
      locality?: string;
    };

    const prev = readSession();
    let customerId = prev.customerId || DEFAULT_CUSTOMER_ID;
    let workerId = prev.workerId || DEFAULT_WORKER_ID;

    if (body.mode === "signup") {
      const name = (body.fullName || "").trim();
      const identity = (body.identity || "").trim();
      if (!name || !identity) {
        return NextResponse.json(
          { error: "Full name and phone or email are required." },
          { status: 400 }
        );
      }

      if (body.role === "customer") {
        const created = await prisma.customer.create({
          data: {
            name,
            phone: identity,
            email: identity.includes("@") ? identity : null,
            avatarHue: Math.floor(Math.random() * 360),
            verified: true,
            addresses: JSON.stringify([])
          }
        });
        customerId = created.id;
      } else {
        const skill = body.skill || "Electrician";
        const locality = body.locality || "Indiranagar";
        const created = await prisma.worker.create({
          data: {
            name,
            phone: identity,
            avatarHue: Math.floor(Math.random() * 360),
            skill,
            locality,
            rating: 4.8,
            jobsDone: 0,
            standardRate: 350,
            cooperative: `${locality} Workers Cooperative`,
            cooperativeId: `coop-${locality.toLowerCase().replace(/\s+/g, "-")}`,
            bio: `Verified ${skill.toLowerCase()} serving ${locality} and nearby areas.`
          }
        });
        workerId = created.id;
      }
    } else {
      // Login mode: match by accountId, or by phone / email / name
      const q = (body.identity || "").trim().toLowerCase();

      if (body.role === "customer") {
        const all = await prisma.customer.findMany({});
        const match = body.accountId
          ? all.find((c) => c.id === body.accountId)
          : all.find(
              (c) =>
                c.phone.toLowerCase() === q ||
                (c.email && c.email.toLowerCase() === q) ||
                c.name.toLowerCase() === q
            );
        if (!match) {
          return NextResponse.json(
            { error: "No customer account found. Please sign up or select an account." },
            { status: 404 }
          );
        }
        customerId = match.id;
      } else {
        const all = await prisma.worker.findMany({});
        const match = body.accountId
          ? all.find((w) => w.id === body.accountId)
          : all.find(
              (w) =>
                w.phone.toLowerCase() === q ||
                w.name.toLowerCase() === q
            );
        if (!match) {
          return NextResponse.json(
            { error: "No worker account found. Please sign up or select an account." },
            { status: 404 }
          );
        }
        workerId = match.id;
      }
    }

    const next = {
      role: body.role,
      customerId,
      workerId
    };

    cookies().set(SESSION_COOKIE, encodeSession(next), {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30
    });

    return NextResponse.json({ session: next });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Authentication failed" },
      { status: 500 }
    );
  }
}
