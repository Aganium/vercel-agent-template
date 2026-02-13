/** GET /api/health — health check + auto re-registration (Vercel Cron). */

import type { NextRequest } from "next/server";
import { registerAgent } from "@/lib/registrar";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const status = { status: "ok", timestamp: Date.now(), agent: process.env.AGENT_NAME || "unknown" };

  // Auto re-register on cron hits
  const apiKey = process.env.AGENT_API_KEY;
  const agentName = process.env.AGENT_NAME;
  if (apiKey && agentName) {
    const baseUrl = new URL(req.url).origin;
    try {
      await registerAgent(agentName, `${baseUrl}/api/message`, apiKey, {
        description: process.env.AGENT_DESCRIPTION,
        capabilities: (process.env.AGENT_CAPABILITIES || "").split(",").filter(Boolean),
      });
      (status as any).registered = true;
    } catch (err) {
      (status as any).registrationError = String(err);
    }
  }

  return Response.json(status);
}
