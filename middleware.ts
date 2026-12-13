import { NextResponse, type NextRequest } from "next/server";
import { pageForPath } from "./lib/locales";

export function middleware(request: NextRequest) {
  if (pageForPath(request.nextUrl.pathname)) return NextResponse.next();

  // Next.js 15 can omit the root document when an optional catch-all throws
  // notFound(). Send unknown English URLs through the complete global 404.
  const response = NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  response.headers.set("X-Robots-Tag", "noindex, follow");
  return response;
}

export const config = { matcher: ["/en/:path*"] };
