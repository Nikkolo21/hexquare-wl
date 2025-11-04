import { NextRequest, NextResponse } from "next/server";
import { getIsBlockedRoutes } from "./data/data-features";

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (getIsBlockedRoutes(pathname)) {
    return NextResponse.redirect(new URL("/404", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
}
