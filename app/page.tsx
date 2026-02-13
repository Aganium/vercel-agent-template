"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [health, setHealth] = useState<any>(null);
  const [card, setCard] = useState<any>(null);

  useEffect(() => {
    fetch("/api/health").then((r) => r.json()).then(setHealth).catch(() => {});
    fetch("/api/card").then((r) => r.json()).then(setCard).catch(() => {});
  }, []);

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🤖 Agenium Agent Dashboard</h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>Manage your agent:// endpoint on Vercel Edge</p>

      <section style={{ background: "#1a1a1a", borderRadius: 12, padding: "1.5rem", marginBottom: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Agent Card</h2>
        {card ? (
          <pre style={{ background: "#111", padding: "1rem", borderRadius: 8, overflow: "auto" }}>
            {JSON.stringify(card, null, 2)}
          </pre>
        ) : (
          <p style={{ color: "#666" }}>Loading...</p>
        )}
      </section>

      <section style={{ background: "#1a1a1a", borderRadius: 12, padding: "1.5rem", marginBottom: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Health Status</h2>
        {health ? (
          <div>
            <p>
              Status: <span style={{ color: health.status === "ok" ? "#4f4" : "#f44" }}>{health.status}</span>
            </p>
            <p>Agent: {health.agent}</p>
            <p>Registered: {health.registered ? "✅" : "❌"}</p>
          </div>
        ) : (
          <p style={{ color: "#666" }}>Loading...</p>
        )}
      </section>

      <section style={{ background: "#1a1a1a", borderRadius: 12, padding: "1.5rem" }}>
        <h2 style={{ marginTop: 0 }}>Quick Actions</h2>
        <button
          onClick={() => fetch("/api/register", { method: "POST" }).then((r) => r.json()).then(alert)}
          style={{
            background: "#2563eb", color: "#fff", border: "none", borderRadius: 8,
            padding: "0.75rem 1.5rem", cursor: "pointer", fontSize: "1rem",
          }}
        >
          Register Agent
        </button>
      </section>
    </main>
  );
}
