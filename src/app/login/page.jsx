
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  Copy,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DEMO_EMAIL = "admin@apex.com";
const DEMO_PASSWORD = "MySecretPass123!";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleDemoLogin = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `Email: ${DEMO_EMAIL}\nPassword: ${DEMO_PASSWORD}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      setError(error.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f7fa] px-4 py-10">
      <div className="w-full max-w-[460px]">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#7367F0] text-white shadow-lg shadow-violet-200">
            <LogIn className="h-7 w-7" />
          </div>

          <h1 className="text-2xl font-semibold text-[#4b465c]">
            APEX
          </h1>

          <p className="mt-2 text-sm text-[#6f6b7d]">
            Admin Dashboard
          </p>
        </div>

        <div className="rounded-xl border border-[#ebe9f1] bg-white p-6 shadow-sm sm:p-8">

          <h2 className="text-xl font-semibold text-[#4b465c]">
            Welcome Back!
          </h2>

          <p className="mt-2 text-sm text-[#6f6b7d]">
            Sign in to access your admin dashboard.
          </p>

          {/* Demo Account */}
          <div className="mt-6 rounded-lg border border-[#e7e5ff] bg-[#f7f6ff] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7367F0] text-white">
                  <UserRound className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#4b465c]">
                    Demo Account
                  </p>
                  <p className="text-xs text-[#858199]">
                    Full admin access
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-medium text-[#7367F0] hover:underline"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="rounded-md bg-white px-3 py-2">
                <span className="text-[#858199]">Email: </span>
                <span className="font-medium text-[#4b465c]">
                  {DEMO_EMAIL}
                </span>
              </div>

              <div className="rounded-md bg-white px-3 py-2">
                <span className="text-[#858199]">Password: </span>
                <span className="font-medium text-[#4b465c]">
                  {DEMO_PASSWORD}
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleDemoLogin}
              className="mt-3 h-9 w-full bg-[#7367F0] text-sm text-white hover:bg-[#6257df]"
            >
              Use Demo Account
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#4b465c]"
              >
                Admin Email
              </label>

              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-[#4b465c]"
              >
                Password
              </label>

              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  className="h-11 pr-11"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858199]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full bg-[#7367F0] text-sm font-semibold text-white hover:bg-[#6257df]"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>

            <p className="text-center text-sm text-[#6f6b7d]">
              New customer?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#7367F0] hover:underline"
              >
                Create Account
              </Link>
            </p>

          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[#a5a2ad]">
          © {new Date().getFullYear()} APEX Admin Dashboard
        </p>

      </div>
    </main>
  );
}
