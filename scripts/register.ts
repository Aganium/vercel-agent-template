#!/usr/bin/env tsx
/** CLI registration script — run with: npm run register */

const DNS_SERVER = process.env.AGENIUM_DNS_SERVER || "dns.agenium.net";
const DNS_PORT = process.env.AGENIUM_DNS_PORT || "3000";
const API_KEY = process.env.AGENT_API_KEY;
const AGENT_NAME = process.env.AGENT_NAME;
const ENDPOINT = process.argv[2]; // Pass endpoint as argument

if (!API_KEY) { console.error("❌ Set AGENT_API_KEY env var"); process.exit(1); }
if (!AGENT_NAME) { console.error("❌ Set AGENT_NAME env var"); process.exit(1); }
if (!ENDPOINT) { console.error("Usage: npm run register <endpoint-url>"); process.exit(1); }

async function main() {
  console.log(`Registering agent://${AGENT_NAME} → ${ENDPOINT}`);

  const resp = await fetch(`http://${DNS_SERVER}:${DNS_PORT}/agent/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      domain: AGENT_NAME,
      endpoint: ENDPOINT,
      description: process.env.AGENT_DESCRIPTION || "",
      capabilities: (process.env.AGENT_CAPABILITIES || "").split(",").filter(Boolean),
    }),
  });

  const data = await resp.json();
  if (resp.ok && data.success) {
    console.log(`✅ Registered as agent://${AGENT_NAME}`);
  } else {
    console.error("❌ Registration failed:", data);
    process.exit(1);
  }
}

main();
