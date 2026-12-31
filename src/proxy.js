import { NextResponse } from "next/server";

import {
  SESSION_COOKIE_NAME,
  verifySession,
} from "./lib/auth/session";

export function proxy(request) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname === "/register" ||
    pathname.startsWith("/register/")
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/api/auth/register") {
    return NextResponse.json(
      { message: "Registration is disabled for this demo." },
      { status: 410 }
    );
  }

  const publicRoutes = [
    "/login",
    "/api/auth/login",
    "/api/auth/demo",
    "/api/auth/logout",
  ];

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);

  if (!session) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { message: "Authentication required." },
        { status: 401 }
      );
    }

    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (session.role === "admin") {
    return NextResponse.next();
  }

  if (session.role === "member") {
    const isMemberPage =
      pathname === "/member" ||
      pathname.startsWith("/member/");

    const isMemberApi =
      pathname === "/api/member" ||
      pathname.startsWith("/api/member/");

    if (isMemberPage || isMemberApi) {
      return NextResponse.next();
    }

    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { message: "You do not have permission to access this resource." },
        { status: 403 }
      );
    }

    return NextResponse.redirect(new URL("/member", request.url));
  }

  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)",
  ],
};