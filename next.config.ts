import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";


const nextConfig = (phase: string): NextConfig => {
  const isDevelopment = phase === PHASE_DEVELOPMENT_SERVER;
  const preventIndexing = process.env.SITE_INDEXABLE === "false" ||
    Boolean(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production");

  return {
    // Keep development output separate so `next build` and restarts cannot
    // remove manifests while the development server is using them.
    distDir: isDevelopment ? ".next-dev" : ".next",
    // Keep the canonical URL shape consistent with PAGE_PATHS (no trailing slash).
    trailingSlash: false,
    reactStrictMode: true,
    // Keep file tracing scoped to this Next.js project when the parent
    // workspace contains another package-lock.json.
    outputFileTracingRoot: process.cwd(),
    turbopack: { root: process.cwd() },
    experimental: { cpus: 1, globalNotFound: true },
    async headers() {
      return preventIndexing ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : [];
    },
    async redirects() {
      return [{ source: "/:path*", has: [{ type: "host", value: "zouhairod.com" }], destination: "https://www.zouhairod.com/:path*", permanent: true }];
    },
  };
};

export default nextConfig;
