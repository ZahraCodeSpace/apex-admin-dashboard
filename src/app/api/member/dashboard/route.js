import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifyMemberSession,
} from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const session = verifyMemberSession(token);

    if (!session) {
      return Response.json(
        { message: "Member access required." },
        { status: 403 }
      );
    }

    return Response.json(
      {
        profile: {
          name: "Alex Morgan",
          email: "member@apex.demo",
          memberSince: "June 2026",
          status: "Active",
        },
        stats: {
          totalOrders: 8,
          deliveredOrders: 6,
          wishlistItems: 4,
        },
        orders: [
          {
            id: "ORD-1082",
            date: "December 28, 2026",
            items: "2 items",
            total: "$249.00",
            status: "Delivered",
          },
          {
            id: "ORD-1075",
            date: "December 21, 2026",
            items: "1 item",
            total: "$129.00",
            status: "Processing",
          },
          {
            id: "ORD-1068",
            date: "December 15, 2026",
            items: "3 items",
            total: "$385.50",
            status: "Delivered",
          },
        ],
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Member dashboard error:", error);

    return Response.json(
      { message: "Unable to load your account information." },
      { status: 500 }
    );
  }
}