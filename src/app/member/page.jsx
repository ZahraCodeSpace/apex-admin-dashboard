"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  CheckCircle2,
  Clock3,
  Heart,
  LogOut,
  Package,
  ShoppingBag,
  UserRound,
} from "lucide-react";

export default function MemberPage() {
  const router = useRouter();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const response = await fetch("/api/member/dashboard", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load dashboard.");
        }

        if (active) {
          setDashboard(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Something went wrong.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } finally {
      router.replace("/login");
      router.refresh();
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7fa]">
        <div className="text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#e7e5ff] border-t-[#7367F0]" />
          <p className="text-sm text-[#858199]">
            Loading your account...
          </p>
        </div>
      </main>
    );
  }

  if (error || !dashboard) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7fa] px-4">
        <div className="w-full max-w-md rounded-xl border border-[#ebe9f1] bg-white p-7 text-center shadow-sm">
          <p className="text-sm text-red-600">
            {error || "Unable to load your account."}
          </p>

          <button
            type="button"
            onClick={() => router.replace("/login")}
            className="mt-5 rounded-lg bg-[#7367F0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6257df]"
          >
            Back to Login
          </button>
        </div>
      </main>
    );
  }

  const { profile, stats, orders } = dashboard;

  return (
    <main className="min-h-screen bg-[#f8f7fa]">

      <header className="border-b border-[#ebe9f1] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7367F0] text-white">
              <ShoppingBag className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide text-[#4b465c]">
                APEX
              </h1>
              <p className="text-[11px] font-medium tracking-wider text-[#a5a2ad]">
                MEMBER PORTAL
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 rounded-lg border border-[#ebe9f1] bg-white px-3 py-2 text-sm font-medium text-[#6f6b7d] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-sm text-[#858199]">
            <UserRound className="h-4 w-4" />
            Member Account
          </div>

          <h2 className="text-2xl font-bold text-[#4b465c] sm:text-3xl">
            Welcome back, {profile.name}!
          </h2>

          <p className="mt-2 text-sm text-[#858199]">
            Here is an overview of your personal account and orders.
          </p>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-xl border border-[#ebe9f1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#858199]">Total Orders</p>
                <h3 className="mt-2 text-2xl font-bold text-[#4b465c]">
                  {stats.totalOrders}
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eeecff] text-[#7367F0]">
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#a5a2ad]">
              All your orders
            </p>
          </div>

          <div className="rounded-xl border border-[#ebe9f1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#858199]">Delivered Orders</p>
                <h3 className="mt-2 text-2xl font-bold text-[#4b465c]">
                  {stats.deliveredOrders}
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e7f8ef] text-[#28a66a]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#a5a2ad]">
              Successfully delivered
            </p>
          </div>

          <div className="rounded-xl border border-[#ebe9f1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#858199]">Wishlist Items</p>
                <h3 className="mt-2 text-2xl font-bold text-[#4b465c]">
                  {stats.wishlistItems}
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fff0f3] text-[#ea5455]">
                <Heart className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#a5a2ad]">
              Saved for later
            </p>
          </div>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[1fr_340px]">

          <section className="overflow-hidden rounded-xl border border-[#ebe9f1] bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#ebe9f1] px-5 py-5">
              <div>
                <h3 className="font-semibold text-[#4b465c]">
                  Recent Orders
                </h3>
                <p className="mt-1 text-xs text-[#a5a2ad]">
                  Your latest purchases
                </p>
              </div>

              <Package className="h-5 w-5 text-[#7367F0]" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-[#faf9fc] text-xs text-[#858199]">
                  <tr>
                    <th className="px-5 py-4 font-medium">Order</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Items</th>
                    <th className="px-5 py-4 font-medium">Total</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f0eef5]">
                  {orders.map((order) => (
                    <tr key={order.id} className="text-[#6f6b7d]">
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#4b465c]">
                        {order.id}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        {order.date}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        {order.items}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-[#4b465c]">
                        {order.total}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                            order.status === "Delivered"
                              ? "bg-[#e7f8ef] text-[#28a66a]"
                              : "bg-[#fff4e5] text-[#e69b24]"
                          }`}
                        >
                          {order.status === "Delivered" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <Clock3 className="h-3.5 w-3.5" />
                          )}
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="rounded-xl border border-[#ebe9f1] bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <UserRound className="h-5 w-5 text-[#7367F0]" />
              <h3 className="font-semibold text-[#4b465c]">
                My Profile
              </h3>
            </div>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eeecff] text-[#7367F0]">
                <UserRound className="h-7 w-7" />
              </div>

              <div className="min-w-0">
                <p className="truncate font-semibold text-[#4b465c]">
                  {profile.name}
                </p>
                <span className="mt-1 inline-flex rounded-full bg-[#e7f8ef] px-2 py-0.5 text-xs font-medium text-[#28a66a]">
                  {profile.status}
                </span>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#f0eef5] pt-5">
              <div>
                <p className="text-xs text-[#a5a2ad]">Email Address</p>
                <p className="mt-1 break-all text-sm font-medium text-[#4b465c]">
                  {profile.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#a5a2ad]">Member Since</p>
                <p className="mt-1 text-sm font-medium text-[#4b465c]">
                  {profile.memberSince}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#a5a2ad]">Account Type</p>
                <p className="mt-1 text-sm font-medium text-[#4b465c]">
                  Demo Member
                </p>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-8 text-center text-xs text-[#a5a2ad]">
          APEX Member Portal · Demo account with limited access
        </p>
      </div>
    </main>
  );
}