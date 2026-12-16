"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { TRADES } from "@/lib/fairWageFloors";
import type { Role } from "@/lib/session";

type AuthMode = "login" | "signup";

type AccountLists = {
  customers: Array<{ id: string; name: string; phone: string; email: string | null }>;
  workers: Array<{ id: string; name: string; phone: string; skill: string; locality: string }>;
};

const LOCALITIES = [
  "Indiranagar",
  "Koramangala",
  "HSR Layout",
  "Jayanagar",
  "Whitefield",
  "Malleswaram"
];

const POLICY_ROWS = [
  { trade: "Electrician", rule: "₹350 / visit minimum · 95% to worker" },
  { trade: "Plumber", rule: "₹350 / visit minimum · 95% to worker" },
  { trade: "Carpenter", rule: "₹400 / visit minimum · 95% to worker" },
  { trade: "Domestic Help", rule: "₹300 / visit minimum · 95% to worker" },
  { trade: "Platform fee", rule: "Capped at 5% · Funds ESIC & PM-JAY" }
];

export function AuthScreen({ onContinue }: { onContinue: () => void }) {
  const router = useRouter();
  const [role, setRole] = useState<Role>("customer");
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [workerSkill, setWorkerSkill] = useState<string>("Electrician");
  const [workerLocality, setWorkerLocality] = useState<string>("Indiranagar");
  const [accounts, setAccounts] = useState<AccountLists>({ customers: [], workers: [] });
  const [selectedAccountId, setSelectedAccountId] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [heroApproved, setHeroApproved] = useState(false);

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((d) => setAccounts(d as AccountLists))
      .catch(() => {});
  }, []);

  async function enterAs(targetRole: Role) {
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/role", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          role: targetRole,
          customerId: "cust-priya",
          workerId: "wrk-sita"
        })
      });
      if (!response.ok) {
        throw new Error("Unable to start the demo session.");
      }
      router.refresh();
      onContinue();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (mode === "signup" && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode,
          role,
          fullName: fullName.trim(),
          identity: identity.trim(),
          accountId: mode === "login" && selectedAccountId ? selectedAccountId : undefined,
          skill: workerSkill,
          locality: workerLocality
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to authenticate.");
      }
      router.refresh();
      onContinue();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setMessage("");
  }

  function scrollToAuth(targetRole: Role) {
    setRole(targetRole);
    const el = document.getElementById("auth-portal");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-white text-ink-900 selection:bg-citron-400 selection:text-ink-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2 text-[20px] font-extrabold tracking-[-0.04em] text-forest-900">
              <span>sahakar</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-citron-400 ring-2 ring-forest-900/10" />
            </a>
            <nav className="hidden items-center gap-6 text-[13px] font-medium text-ink-500 md:flex">
              <a href="#fair-wage" className="transition hover:text-ink-900">
                Fair-wage floors
              </a>
              <a href="#split" className="transition hover:text-ink-900">
                95/5 Split
              </a>
              <a href="#auth-portal" className="transition hover:text-ink-900">
                Verification
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToAuth("worker")}
              className="hidden text-[13px] font-semibold text-ink-700 transition hover:text-ink-900 sm:inline-block"
            >
              Sign in
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => enterAs("customer")}
              className="rounded-full bg-green-700 px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-green-600 disabled:opacity-60"
            >
              {pending ? "Entering…" : "Open live demo"}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-ink-50 px-3 py-1 text-[11px] font-semibold text-ink-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
              Cooperative-owned skilled work marketplace
            </div>
            <h1 className="mt-5 text-[42px] font-bold leading-[1.03] tracking-[-0.04em] text-ink-900 sm:text-[60px]">
              Skilled work, paid with a nod.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-500 sm:text-[16px]">
              Every booking keeps{" "}
              <span className="rounded bg-citron-400/70 px-1.5 py-0.5 font-semibold text-ink-900">
                95% with the worker
              </span>
              . Fair-wage floors are set by local cooperative societies—never by surge algorithms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={pending}
                onClick={() => enterAs("customer")}
                className="rounded-full bg-green-700 px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-green-600 disabled:opacity-60"
              >
                Enter as Customer
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => enterAs("worker")}
                className="rounded-full border border-ink-200 bg-white px-6 py-3 text-[14px] font-semibold text-ink-900 transition hover:border-ink-300 hover:bg-ink-50 disabled:opacity-60"
              >
                Enter as Worker
              </button>
            </div>
          </div>

          {/* Floating Cooperative Dispatch Card (Nod Slack-card equivalent) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-ink-100 bg-white p-5 shadow-elevated sm:p-6">
              <div className="flex items-center justify-between border-b border-ink-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-forest-900 text-[12px] font-bold text-citron-400">
                    SS
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-ink-900">
                      SahakarSeva Escrow
                    </div>
                    <div className="text-[11px] text-ink-500">
                      Indiranagar Coop · Verified Dispatch
                    </div>
                  </div>
                </div>
                <span className="tabular-nums text-[11px] font-medium text-ink-500">
                  9:41 AM
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[14px] font-semibold text-ink-900">
                      Electrical inspection · Ramesh Kumar
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-ink-500">
                      Customer offered ₹500.{" "}
                      <span className="rounded bg-citron-400/75 px-1.5 py-0.5 font-medium text-ink-900">
                        Meets ₹350 fair-wage floor
                      </span>{" "}
                      with ₹475 going directly to Ramesh.
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="tabular-nums text-[20px] font-bold tracking-[-0.02em] text-ink-900">
                      ₹500
                    </div>
                    <div className="tabular-nums text-[11px] font-semibold text-green-700">
                      95% worker
                    </div>
                  </div>
                </div>

                {/* 95 / 5 Mini Bar */}
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-100 flex">
                  <div className="bg-green-700" style={{ width: "95%" }} />
                  <div className="bg-coral-500" style={{ width: "5%" }} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {heroApproved ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-citron-400 px-3.5 py-1.5 text-[12px] font-semibold text-ink-900">
                      ✓ Approved · ₹475 released to Ramesh
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setHeroApproved(true)}
                        className="rounded-full bg-green-700 px-4 py-1.5 text-[12px] font-semibold text-white transition hover:bg-green-600"
                      >
                        Approve payout
                      </button>
                      <button
                        type="button"
                        onClick={() => enterAs("customer")}
                        className="rounded-full border border-ink-200 px-3.5 py-1.5 text-[12px] font-semibold text-ink-700 transition hover:bg-ink-50"
                      >
                        View booking
                      </button>
                    </div>
                  )}
                  <span className="text-[11px] font-medium text-ink-500">
                    ESIC + PM-JAY covered
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Brand Wordmark + Interactive 3D Citron Sphere */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-ink-100 pt-8 sm:mt-16 sm:flex-row">
          <div className="flex items-center gap-3 sm:gap-5 select-none">
            <span className="text-[52px] font-extrabold leading-none tracking-[-0.06em] text-forest-900 sm:text-[84px]">
              sahak
            </span>
            <button
              type="button"
              onClick={() => setHeroApproved((v) => !v)}
              title="Click to toggle cooperative approval"
              className="citron-sphere group relative flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-20 sm:w-20"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-forest-900 sm:text-[12px]">
                {heroApproved ? "✓" : "95%"}
              </span>
            </button>
            <span className="text-[52px] font-extrabold leading-none tracking-[-0.06em] text-forest-900 sm:text-[84px]">
              r
            </span>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-[12px] font-semibold text-ink-900">
              {heroApproved ? "Payout approved with a nod." : "Tap the sphere to simulate escrow release"}
            </div>
            <div className="mt-0.5 text-[11px] text-ink-500">
              Zero investor extraction · 100% worker-owned societies
            </div>
          </div>
        </div>
      </section>

      {/* Electric Citron Section: Fair-Wage Floors & 95/5 Split */}
      <section id="fair-wage" className="bg-citron-400 px-5 py-14 text-ink-900 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[34px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[46px]">
                Fair wages that explain themselves.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[14px] leading-relaxed text-forest-900/85 sm:text-[15px]">
                Every trade has a transparent floor set by the worker&apos;s own primary cooperative
                society. No hidden commissions, no race-to-the-bottom bidding.
              </p>
            </div>
          </div>

          <div id="split" className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Left wide white policy table card */}
            <div className="rounded-3xl bg-white p-6 shadow-card lg:col-span-7">
              <div className="flex items-center justify-between border-b border-ink-100 pb-4">
                <div>
                  <div className="text-[15px] font-bold text-ink-900">
                    Cooperative wage policy, Bengaluru
                  </div>
                  <div className="text-[12px] text-ink-500">
                    Enforced automatically on every booking &amp; open job post
                  </div>
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-green-700">
                  Active
                </span>
              </div>
              <div className="divide-y divide-ink-100">
                {POLICY_ROWS.map((row) => (
                  <div
                    key={row.trade}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <span className="text-[13px] font-medium text-ink-500">{row.trade}</span>
                    <span className="tabular-nums text-[13px] font-semibold text-ink-900">
                      {row.rule}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right narrow white recommendation/split card */}
            <div className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-card lg:col-span-5">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wider text-green-700">
                  Transparent split
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="tabular-nums text-[44px] font-bold leading-none tracking-[-0.04em] text-ink-900">
                    95%
                  </span>
                  <span className="text-[14px] font-medium text-ink-500">
                    to the worker
                  </span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
                  On a ₹500 booking, the worker takes home{" "}
                  <strong className="tabular-nums text-ink-900">₹475</strong> instead of ₹375 on a
                  typical 25% commission app.
                </p>

                <div className="mt-5 space-y-2 rounded-2xl bg-ink-50 p-4">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-ink-500">Worker payout</span>
                    <span className="tabular-nums font-bold text-green-700">₹475 (95%)</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-ink-500">Cooperative ops &amp; welfare</span>
                    <span className="tabular-nums font-semibold text-coral-500">₹25 (5%)</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => enterAs("worker")}
                className="mt-6 w-full rounded-full bg-citron-400 px-4 py-3 text-[13px] font-bold text-ink-900 transition hover:bg-citron-500"
              >
                ✓ Explore worker earnings &amp; welfare
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Section: Interactive Auth & Role Portal */}
      <section id="auth-portal" className="bg-forest-900 px-5 py-14 text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="text-[34px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px]">
              Enter the cooperative workspace.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#9EB5A9]">
              Switch seamlessly between the Customer and Worker views in a single session, or sign
              in below to launch the full interactive prototype.
            </p>

            <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              <div className="flex items-baseline justify-between py-4">
                <span className="text-[13px] text-[#9EB5A9]">Worker take-home</span>
                <div className="flex items-baseline gap-3">
                  <span className="tabular-nums text-[13px] text-[#9EB5A9] line-through">75%</span>
                  <span className="tabular-nums text-[28px] font-bold tracking-[-0.03em] text-citron-400">
                    95%
                  </span>
                </div>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <span className="text-[13px] text-[#9EB5A9]">Verification layers</span>
                <span className="tabular-nums text-[28px] font-bold tracking-[-0.03em] text-white">
                  4-step
                </span>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <span className="text-[13px] text-[#9EB5A9]">Algorithmic surge</span>
                <span className="tabular-nums text-[28px] font-bold tracking-[-0.03em] text-white">
                  ₹0
                </span>
              </div>
            </div>
          </div>

          {/* Auth Card */}
          <div className="lg:col-span-6">
            <section className="mx-auto w-full max-w-[440px] rounded-3xl border border-white/10 bg-white p-6 text-ink-900 shadow-elevated sm:p-7">
              <div
                role="group"
                aria-label="Choose your account type"
                className="flex rounded-full border border-ink-100 bg-ink-50 p-1"
              >
                <RoleButton
                  active={role === "worker"}
                  onClick={() => setRole("worker")}
                  icon={<WorkerIcon />}
                >
                  I am a Worker
                </RoleButton>
                <RoleButton
                  active={role === "customer"}
                  onClick={() => setRole("customer")}
                  icon={<PersonIcon />}
                >
                  I am a Customer
                </RoleButton>
              </div>

              <div role="tablist" aria-label="Account access" className="mt-5 flex border-b border-ink-100">
                <ModeTab active={mode === "login"} onClick={() => changeMode("login")}>
                  Login
                </ModeTab>
                <ModeTab active={mode === "signup"} onClick={() => changeMode("signup")}>
                  Sign Up
                </ModeTab>
              </div>

              <form onSubmit={submit} className="mt-5 space-y-4">
                {mode === "login" ? (
                  <div>
                    <label
                      htmlFor="quick-account"
                      className="mb-1.5 block text-[12px] font-semibold text-ink-900"
                    >
                      Quick-select {role} account
                    </label>
                    <select
                      id="quick-account"
                      value={selectedAccountId}
                      onChange={(e) => setSelectedAccountId(e.target.value)}
                      className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-[13px] text-ink-900 focus:border-green-700 focus:outline-none"
                    >
                      <option value="">Type phone / email below, or pick an account…</option>
                      {role === "customer"
                        ? accounts.customers.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({c.phone})
                            </option>
                          ))
                        : accounts.workers.map((w) => (
                            <option key={w.id} value={w.id}>
                              {w.name} — {w.skill} ({w.locality})
                            </option>
                          ))}
                    </select>
                  </div>
                ) : null}

                {mode === "signup" ? (
                  <>
                    <FormField label="Full Name" htmlFor="full-name">
                      <InputWithIcon icon={<PersonIcon />}>
                        <input
                          id="full-name"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          placeholder="Enter your full name"
                          className="auth-input"
                        />
                      </InputWithIcon>
                    </FormField>
                    {role === "worker" ? (
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="worker-skill"
                            className="mb-1.5 block text-[12px] font-semibold text-ink-900"
                          >
                            Trade
                          </label>
                          <select
                            id="worker-skill"
                            value={workerSkill}
                            onChange={(e) => setWorkerSkill(e.target.value)}
                            className="h-10 w-full rounded-xl border border-ink-200 bg-white px-2.5 text-[12px] text-ink-900"
                          >
                            {TRADES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="worker-locality"
                            className="mb-1.5 block text-[12px] font-semibold text-ink-900"
                          >
                            Locality
                          </label>
                          <select
                            id="worker-locality"
                            value={workerLocality}
                            onChange={(e) => setWorkerLocality(e.target.value)}
                            className="h-10 w-full rounded-xl border border-ink-200 bg-white px-2.5 text-[12px] text-ink-900"
                          >
                            {LOCALITIES.map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ) : null}
                  </>
                ) : null}

                <FormField label="Phone Number or Email" htmlFor="identity">
                  <InputWithIcon icon={<PhoneIcon />}>
                    <input
                      id="identity"
                      autoComplete="username"
                      required={mode === "signup" || !selectedAccountId}
                      value={identity}
                      onChange={(event) => setIdentity(event.target.value)}
                      placeholder="Enter phone number or email"
                      className="auth-input"
                    />
                  </InputWithIcon>
                </FormField>

                <FormField label="Password" htmlFor="password">
                  <InputWithIcon icon={<LockIcon />}>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      minLength={selectedAccountId && mode === "login" ? undefined : 8}
                      required={mode === "signup" || !selectedAccountId}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      className="auth-input"
                    />
                    <VisibilityButton
                      visible={showPassword}
                      onClick={() => setShowPassword((visible) => !visible)}
                    />
                  </InputWithIcon>
                </FormField>

                {mode === "signup" ? (
                  <FormField label="Confirm Password" htmlFor="confirm-password">
                    <InputWithIcon icon={<LockIcon />}>
                      <input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        minLength={8}
                        required
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        placeholder="Confirm your password"
                        className="auth-input"
                      />
                      <VisibilityButton
                        visible={showConfirmPassword}
                        onClick={() => setShowConfirmPassword((visible) => !visible)}
                      />
                    </InputWithIcon>
                  </FormField>
                ) : (
                  <div className="-mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setMessage("Password reset is not available in this demo.")}
                      className="text-[12px] font-semibold text-coral-500 hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {message ? (
                  <p role="status" className="text-[12px] font-medium text-coral-600">
                    {message}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={pending}
                  className="w-full rounded-full bg-forest-900 py-3 text-[14px] font-semibold text-white transition hover:bg-green-700 disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? "Please wait…" : mode === "login" ? "Login" : "Sign Up"}
                </button>
              </form>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-ink-100" />
                <span className="text-[11px] font-medium text-ink-500">or</span>
                <div className="h-px flex-1 bg-ink-100" />
              </div>

              <button
                type="button"
                disabled={pending}
                onClick={() => enterAs(role)}
                className="mt-3 w-full rounded-full bg-citron-400 py-2.5 text-[13px] font-bold text-ink-900 transition hover:bg-citron-500 disabled:opacity-60"
              >
                Skip sign in · Enter {role} demo →
              </button>

              <p className="mt-4 text-center text-[12px] text-ink-500">
                {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => changeMode(mode === "login" ? "signup" : "login")}
                  className="font-semibold text-green-700 hover:underline"
                >
                  {mode === "login" ? "Sign Up" : "Login"}
                </button>
              </p>
            </section>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-ink-100 bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-[17px] font-extrabold tracking-[-0.04em] text-forest-900">
              <span>sahakar</span>
              <span className="inline-block h-2 w-2 rounded-full bg-citron-400" />
            </div>
            <div className="mt-0.5 text-[12px] text-ink-500">
              Cooperative-owned digital marketplace for skilled workers.
            </div>
          </div>
          <div className="text-[12px] text-ink-500">
            © 2026 SahakarSeva Cooperative · 95% to Worker · 5% to Platform
          </div>
        </div>
      </footer>
    </div>
  );
}

function RoleButton({
  active,
  onClick,
  icon,
  children
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-2 py-2.5 text-[12px] font-semibold transition sm:text-[13px] ${
        active
          ? "bg-forest-900 text-citron-400 shadow-sm"
          : "text-ink-500 hover:text-ink-900"
      }`}
    >
      {icon}
      <span className="truncate">{children}</span>
    </button>
  );
}

function ModeTab({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`-mb-px flex-1 border-b-2 py-2.5 text-[13px] font-semibold transition ${
        active
          ? "border-forest-900 text-forest-900"
          : "border-transparent text-ink-500 hover:text-ink-900"
      }`}
    >
      {children}
    </button>
  );
}

function FormField({
  label,
  htmlFor,
  children
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[12px] font-semibold text-ink-900">
        {label}
      </label>
      {children}
    </div>
  );
}

function InputWithIcon({
  icon,
  children
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="flex h-10 items-center gap-2 rounded-xl border border-ink-200 px-3 focus-within:border-green-700 focus-within:ring-2 focus-within:ring-green-700/10">
      <span className="shrink-0 text-ink-500" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
  );
}

function VisibilityButton({
  visible,
  onClick
}: {
  visible: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? "Hide password" : "Show password"}
      className="shrink-0 text-ink-500 hover:text-ink-900"
    >
      <EyeIcon />
    </button>
  );
}

function WorkerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 8V5a4 4 0 0 1 8 0v3M5 10h14l2 10H3l2-10Z" />
      <path d="M9 10v3m6-3v3M8 16h8" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
