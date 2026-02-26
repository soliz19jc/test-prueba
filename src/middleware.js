import { NextResponse } from "next/server";

const PROTECTED_ROUTES = ["/menu", "/technical"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("session");

  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && session?.value !== "authenticated") {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Si ya está logueado e intenta ir a /login, redirigir al menú
  if (pathname === "/login" && session?.value === "authenticated") {
    return NextResponse.redirect(new URL("/menu", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/menu/:path*", "/technical/:path*", "/login"],
};
