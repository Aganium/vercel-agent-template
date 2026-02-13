# vercel-agent-template

Deploy an **Agenium agent:// endpoint** on Vercel Edge in minutes.

## Quick Start

1. **Deploy to Vercel:**

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/agenium/vercel-agent-template)

2. **Set environment variables** in Vercel dashboard (see `.env.example`)

3. **Register your agent:**
   ```bash
   npm run register https://your-app.vercel.app/api/message
   ```

## Architecture

```
/api/message     → POST  — Main agent:// endpoint (Edge Function)
/api/card        → GET   — Agent card (/.well-known/agent.json)
/api/health      → GET   — Health check + auto re-registration (Cron)
/api/register    → POST  — On-demand registration
/                → GET   — Dashboard (Next.js)
```

## Vercel Ecosystem Integration

| Feature | Usage |
|---------|-------|
| **Edge Functions** | Low-latency agent endpoint |
| **KV** | Cache DNS resolution |
| **Postgres** | Session state storage |
| **Blob** | File storage for agent data |
| **Cron** | Auto health check + re-registration every 5 min |
| **Next.js** | Visual agent dashboard |

## Customization

Edit `api/message.ts` → `handleMessage()` to add your agent logic:

```typescript
async function handleMessage(text: string, sessionId?: string): Promise<string> {
  // Call OpenAI, run tools, query databases, etc.
  const result = await myAgentLogic(text);
  return result;
}
```

## Configuration

```env
AGENT_API_KEY=dom_your64hexkey
AGENT_NAME=my-agent
AGENT_DESCRIPTION=My Vercel agent
AGENT_CAPABILITIES=general,search
```

## License

MIT
