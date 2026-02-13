/** GET /api/card — serves /.well-known/agent.json */

import type { NextRequest } from "next/server";
import { generateAgentCard } from "@/lib/agent-card";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const baseUrl = new URL(req.url).origin;
  const card = generateAgentCard(baseUrl);
  return Response.json(card, {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGINS || "*",
    },
  });
}
