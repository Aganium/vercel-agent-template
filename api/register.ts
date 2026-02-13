/** POST /api/register — on-demand registration. */

import type { NextRequest } from "next/server";
import { registerAgent } from "@/lib/registrar";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const apiKey = process.env.AGENT_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "AGENT_API_KEY not configured" }, { status: 500 });
  }

  const agentName = process.env.AGENT_NAME;
  if (!agentName) {
    return Response.json({ error: "AGENT_NAME not configured" }, { status: 500 });
  }

  const baseUrl = new URL(req.url).origin;
  const result = await registerAgent(agentName, `${baseUrl}/api/message`, apiKey, {
    description: process.env.AGENT_DESCRIPTION,
    capabilities: (process.env.AGENT_CAPABILITIES || "").split(",").filter(Boolean),
  });

  return Response.json(result, { status: result.success ? 200 : 500 });
}
