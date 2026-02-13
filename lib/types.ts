/** Agenium protocol types */

export interface AgentMessage {
  version: string;
  messageId: string;
  type: "REQUEST" | "RESPONSE" | "EVENT";
  sessionId?: string;
  timestamp: number;
  payload: {
    method: string;
    params?: Record<string, unknown>;
    result?: unknown;
    error?: { code: number; message: string };
  };
}

export interface AgentCard {
  name: string;
  description: string;
  endpoint: string;
  capabilities: string[];
  protocolVersions: string[];
  authentication?: {
    type: string;
    required: boolean;
  };
}

export interface ResolvedAgent {
  name: string;
  endpoint: string;
  publicKey?: string;
  description?: string;
  capabilities: string[];
}

export interface RegistrationResult {
  success: boolean;
  domain?: string;
  error?: string;
}
