"use client";

import { useState } from "react";
import { AuthScreen } from "@/components/AuthScreen";
import { AppShell } from "@/components/AppShell";

export function AuthGate({
  session,
  customer,
  worker
}: {
  session: { role: "customer" | "worker"; customerId: string; workerId: string };
  customer: {
    name: string;
    phone: string;
    avatarHue: number;
    addresses: string;
  };
  worker: {
    id: string;
    name: string;
    phone: string;
    avatarHue: number;
    skill: string;
    locality: string;
    rating: number;
    jobsDone: number;
    standardRate: number;
    cooperative: string;
    bio: string;
    spotlightPoints: number;
    spotlightBoosts: number;
    aadhaarOk: boolean;
    digilockerOk: boolean;
    policeOk: boolean;
    coopSignoffOk: boolean;
    esicOk: boolean;
    pmjayOk: boolean;
    pensionOk: boolean;
    emergencyOk: boolean;
    availabilityFrom: string;
    availabilityTo: string;
    serviceRadiusKm: number;
    voiceLanguage: string;
  };
}) {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <AuthScreen onContinue={() => setEntered(true)} />;
  }

  return (
    <AppShell
      session={session}
      customer={customer}
      worker={worker}
      onSignOut={() => setEntered(false)}
    />
  );
}
