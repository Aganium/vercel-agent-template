/** POST /api/message — agent:// endpoint (Edge Function). */

import type { NextRequest } from "next/server";
import type { AgentMessage } from "@/lib/types";
import { reportBug } from "@/lib/bug-reporter";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const message: AgentMessage = await req.json();

    // Validate protocol version
    if (message.version !== "1.0") {
      return Response.json(
        buildResponse(message.messageId, null, { code: 400, message: "Unsupported protocol version" }),
        { status: 400 }
      );
    }

    const method = message.payload?.method;
    const params = message.payload?.params || {};

    // Route by method — customize this for your agent
    let result: unknown;
    switch (method) {
      case "message":
        result = await handleMessage(params.text as string, message.sessionId);
        break;
      case "health":
        result = { status: "ok", timestamp: Date.now() };
        break;
      default:
        return Response.json(
          buildResponse(message.messageId, null, { code: 404, message: `Unknown method: ${method}` }),
          { status: 404 }
        );
    }

    return Response.json(buildResponse(message.messageId, result));
  } catch (err: any) {
    reportBug({ severity: 'high', errorType: 'internal', errorCode: 'MESSAGE_ERROR', message: err.message || String(err), stackTrace: err.stack, endpoint: '/api/message' }, 'vercel-agent-template');
    return Response.json(
      buildResponse("", null, { code: 500, message: String(err) }),
      { status: 500 }
    );
  }
}

/** Handle incoming messages — customize this! */
async function handleMessage(text: string, sessionId?: string): Promise<string> {
  // TODO: Replace with your agent logic (LLM call, tool use, etc.)
  return `Echo: ${text}`;
}

function buildResponse(
  messageId: string,
  result: unknown,
  error?: { code: number; message: string }
) {
  return {
    version: "1.0",
    messageId: crypto.randomUUID(),
    type: "RESPONSE",
    timestamp: Date.now(),
    payload: error
      ? { success: false, error }
      : { success: true, result },
  };
}
