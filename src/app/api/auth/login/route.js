"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [loadingRole, setLoadingRole] = useState("");
  const [error, setError] = useState("");

  const handleDemoLogin = async (role) => {
    setError("");
    setLoadingRole(role);

    try {
      const response = await fetch("/api/auth/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to enter demo.");
      }

      router.replace(data.redirectTo);
      router.refresh();
    } catch (error) {
      setError(error.message || "Something went wrong.");
      setLoadingRole("");
    }
  };

  const isLoading = Boolean(loadingRole);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f7fb] px-4 py-12">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#7367f0]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[480px] w-[480px] rounded-full bg-[#a99ffb]/15 blur-3xl" />

      <div className="relative w-full max-w-[880px]">

        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7367F0] text-white shadow-xl shadow-[#7367F0]/25">
            <LayoutDashboard className="h-8 w-8" />
          </div>

          <h1 className="text-3xl font-bold tracking-[0.08em] text-[#4b465c]">
            APEX
          </h1>

          <p className="mt-2 text-sm font-medium tracking-[0.16em] text-[#858199]">
            ADMIN DASHBOARD
          </p>

          <div className="mt-9">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e8e5ff] bg-white px-3 py-1.5 text-xs font-semibold text-[#7367F0] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              INTERACTIVE DEMO
            </div>

            <h2 className="text-2xl font-bold text-[#4b465c] sm:text-3xl">
              Welcome to APEX
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#858199]">
              Choose how you would like to explore the dashboard.
              Select a demo account to continue.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {/* Admin Card */}
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleDemoLogin("admin")}
            className="group relative overflow-hidden rounded-2xl border border-[#e8e5ff] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7367F0]/50 hover:shadow-xl hover:shadow-[#7367F0]/10 disabled:cursor-not-allowed disabled:opacity-60 sm:p-8"
          >
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#7367F0]/5 blur-2xl transition-all group-hover:bg-[#7367F0]/10" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#7367F0] text-white shadow-lg shadow-[#7367F0]/20">
                  <ShieldCheck className="h-7 w-7" />
                </div>

                <span className="rounded-full bg-[#eeecff] px-3 py-1 text-[11px] font-bold tracking-wide text-[#7367F0]">
                  FULL ACCESS
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#4b465c]">
                Admin
              </h3>

              <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#858199]">
                Explore the complete dashboard and manage all available features.
              </p>

              <div className="my-6 space-y-3 border-t border-[#f0eef5] pt-5">
                {[
                  "Manage products and orders",
                  "Manage users and permissions",
                  "Access analytics and settings",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#6f6b7d]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7367F0]" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#7367F0] text-sm font-semibold text-white transition-colors group-hover:bg-[#6257df]">
                {loadingRole === "admin" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Entering...
                  </>
                ) : (
                  <>
                    Continue as Admin
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </div>
            </div>
          </button>

          {/* Member Card */}
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleDemoLogin("member")}
            className="group relative overflow-hidden rounded-2xl border border-[#ebe9f1] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#a5a0b8] hover:shadow-xl hover:shadow-[#4b465c]/5 disabled:cursor-not-allowed disabled:opacity-60 sm:p-8"
          >
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#a5a2ad]/10 blur-2xl" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f0eef5] text-[#625d71]">
                  <UserRound className="h-7 w-7" />
                </div>

                <span className="rounded-full bg-[#f0eef5] px-3 py-1 text-[11px] font-bold tracking-wide text-[#625d71]">
                  LIMITED ACCESS
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#4b465c]">
                Member
              </h3>

              <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#858199]">
                Explore the personal account experience with access to your own information.
              </p>

              <div className="my-6 space-y-3 border-t border-[#f0eef5] pt-5">
                {[
                  "View your profile",
                  "View your own orders",
                  "Access your personal information",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#6f6b7d]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8b8798]" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#e7e5ed] bg-white text-sm font-semibold text-[#4b465c] transition-all group-hover:border-[#7367F0] group-hover:text-[#7367F0]">
                {loadingRole === "member" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Entering...
                  </>
                ) : (
                  <>
                    Continue as Member
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </div>
            </div>
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-5 max-w-xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-xs font-medium text-[#a5a2ad]">
            DEMO ACCESS · NO REGISTRATION REQUIRED
          </p>

          <p className="mt-2 text-xs text-[#b0adba]">
            Use the sample environment to explore APEX.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-[#a5a2ad]">
          © {new Date().getFullYear()} APEX Admin Dashboard
        </p>
      </div>
    </main>
  );
}