/** API key registration with the Agenium DNS system. */

import type { RegistrationResult } from "./types";

const DNS_SERVER = process.env.AGENIUM_DNS_SERVER || "dns.agenium.net";
const DNS_PORT = process.env.AGENIUM_DNS_PORT || "3000";

export async function registerAgent(
  name: string,
  endpoint: string,
  apiKey: string,
  options?: { description?: string; capabilities?: string[] }
): Promise<RegistrationResult> {
  const url = `http://${DNS_SERVER}:${DNS_PORT}/agent/register`;

  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "User-Agent": "vercel-agent-template/0.1.0",
    },
    body: JSON.stringify({
      domain: name,
      endpoint,
      description: options?.description || "",
      capabilities: options?.capabilities || [],
    }),
  });

  if (!resp.ok) {
    const text = await resp.text();
    return { success: false, error: `Registration failed: ${resp.status} ${text}` };
  }

  const data = await resp.json();
  return { success: true, domain: data.data?.domain || name };
}
