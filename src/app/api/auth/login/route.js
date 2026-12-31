import { cookies } from "next/headers";

import {
  createAdminSession,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from "@/lib/auth/session";

import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

function safeCompare(valueA, valueB) {
  const a = Buffer.from(valueA);
  const b = Buffer.from(valueB);

  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

export async function POST(request) {
  try {
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const adminEmail = process.env.APEX_ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.APEX_ADMIN_PASSWORD;
    const sessionSecret = process.env.APEX_SESSION_SECRET;

    if (!adminEmail || !adminPassword || !sessionSecret || sessionSecret.length < 32) {
      return Response.json(
        { message: "Admin login is not configured correctly." },
        { status: 503 }
      );
    }

    if (!email || !password) {
      return Response.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    const validEmail = safeCompare(email, adminEmail);
    const validPassword = safeCompare(password, adminPassword);

    if (!validEmail || !validPassword) {
      return Response.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createAdminSession();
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
      redirectTo: "/",
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return Response.json(
      { message: "Unable to login. Please try again." },
      { status: 500 }
    );
  }
}