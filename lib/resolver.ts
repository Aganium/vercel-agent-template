/** DNS resolution for agent:// URIs with optional Vercel KV caching. */

import type { ResolvedAgent } from "./types";

const DNS_SERVER = process.env.AGENIUM_DNS_SERVER || "dns.agenium.net";
const DNS_PORT = process.env.AGENIUM_DNS_PORT || "3000";
const TTL_SECONDS = 300;

// In-memory fallback cache
const memCache = new Map<string, { agent: ResolvedAgent; expires: number }>();

async function getFromKV(key: string): Promise<ResolvedAgent | null> {
  try {
    const { kv } = await import("@vercel/kv");
    const cached = await kv.get<ResolvedAgent>(key);
    return cached;
  } catch {
    // KV not configured — use memory cache
    const entry = memCache.get(key);
    if (entry && entry.expires > Date.now()) return entry.agent;
    return null;
  }
}

async function setInKV(key: string, value: ResolvedAgent): Promise<void> {
  try {
    const { kv } = await import("@vercel/kv");
    await kv.set(key, value, { ex: TTL_SECONDS });
  } catch {
    memCache.set(key, { agent: value, expires: Date.now() + TTL_SECONDS * 1000 });
  }
}

export async function resolveAgent(agentUri: string): Promise<ResolvedAgent> {
  const name = agentUri.replace("agent://", "").toLowerCase();
  const cacheKey = `agent:${name}`;

  const cached = await getFromKV(cacheKey);
  if (cached) return cached;

  const url = `http://${DNS_SERVER}:${DNS_PORT}/agent/lookup/${name}`;
  const resp = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "vercel-agent-template/0.1.0" },
  });

  if (resp.status === 404) throw new Error(`Agent not found: ${name}`);
  if (!resp.ok) throw new Error(`DNS error: ${resp.status}`);

  const data = await resp.json();
  if (!data.success || !data.data) throw new Error(`Agent not found: ${name}`);

  const d = data.data;
  const agent: ResolvedAgent = {
    name: d.domain || name,
    endpoint: d.endpoint,
    publicKey: d.publicKey || "",
    description: d.description,
    capabilities: d.capabilities || [],
  };

  await setInKV(cacheKey, agent);
  return agent;
}
