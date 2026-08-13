import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname } = request.nextUrl;

  // No token → go to login
  if (!token) {
    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  try {
    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET
    );

    const { payload } = await jwtVerify(token, secret);

    const role = payload.role;

    // USER trying to access ADMIN
    if (pathname.startsWith("/admin") && role !== "ADMIN") {
      return NextResponse.redirect(
        new URL("/user", request.url)
      );
    }

    // ADMIN trying to access USER
    if (pathname.startsWith("/user") && role !== "USER") {
      return NextResponse.redirect(
        new URL("/admin", request.url)
      );
    }

    return NextResponse.next();
  } catch (error) {
    console.error("JWT verification failed:", error);

    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }
}

export const config = {
  matcher: ["/user/:path*", "/admin/:path*"],
};