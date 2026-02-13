/** Dynamic agent card generation. */

import type { AgentCard } from "./types";

export function generateAgentCard(baseUrl: string): AgentCard {
  return {
    name: process.env.AGENT_NAME || "vercel-agent",
    description: process.env.AGENT_DESCRIPTION || "An Agenium agent running on Vercel Edge",
    endpoint: `${baseUrl}/api/message`,
    capabilities: (process.env.AGENT_CAPABILITIES || "general").split(",").map((s) => s.trim()),
    protocolVersions: ["1.0"],
    authentication: {
      type: "bearer",
      required: false,
    },
  };
}
