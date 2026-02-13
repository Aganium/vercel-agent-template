/** Auth + rate limiting middleware. */

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Simple in-memory rate limiter (resets per cold start)
const rateLimits = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 100; // requests per window
const WINDOW_MS = 60_000; // 1 minute

// Configure ALLOWED_ORIGINS in Vercel env vars for production (comma-separated)
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGINS || "*";

export function middleware(req: NextRequest) {
  // CORS for agent:// protocol
  if (req.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  // Rate limiting by IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const now = Date.now();
  let entry = rateLimits.get(ip);
  if (!entry || entry.resetAt < now) {
    entry = { count: 0, resetAt: now + WINDOW_MS };
    rateLimits.set(ip, entry);
  }
  entry.count++;

  if (entry.count > RATE_LIMIT) {
    return Response.json(
      { error: "Rate limit exceeded" },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const response = NextResponse.next();
  response.headers.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  response.headers.set("X-RateLimit-Remaining", String(RATE_LIMIT - entry.count));
  return response;
}

export const config = {
  matcher: "/api/:path*",
};
