import { NextResponse, type NextRequest } from "next/server";
import { pageForPath } from "./lib/locales";

export function middleware(request: NextRequest) {
  if (pageForPath(request.nextUrl.pathname)) return NextResponse.next();

  // Next.js 15 can omit the root document when an optional catch-all throws
  // notFound(). Rewrite unknown URLs to complete error documents instead.
  const destination = request.nextUrl.pathname.startsWith("/ar/") ? "/ar/404" : "/_not-found";
  const response = NextResponse.rewrite(new URL(destination, request.url), { status: 404 });
  response.headers.set("X-Robots-Tag", "noindex, follow");
  return response;
}

export const config = { matcher: ["/en/:path*", "/ar/:path*"] };
