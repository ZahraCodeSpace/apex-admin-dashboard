import { cookies } from "next/headers";

import {
  createRoleSession,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();
    const role = String(body.role || "").trim().toLowerCase();

    if (!["admin", "member"].includes(role)) {
      return Response.json(
        { message: "Please select a valid demo role." },
        { status: 400 }
      );
    }

    const token = createRoleSession(role);
    const cookieStore = await cookies();

    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    return Response.json({
      success: true,
      role,
      redirectTo:
        role === "admin"
          ? "/dashboards/analytics"
          : "/member",
    });
  } catch (error) {
    console.error("Demo login error:", error);

    return Response.json(
      { message: "Unable to start the demo session. Please try again." },
      { status: 500 }
    );
  }
}