import Anthropic from "@anthropic-ai/sdk";

export const DEFAULT_MODEL =
  process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514";

export const DEFAULT_MAX_TOKENS =
  Number(process.env.ANTHROPIC_MAX_TOKENS ?? "") || 8096;

let clientInstance: Anthropic | null = null;

export function getAnthropicClient(options?: {
  apiKey?: string;
  baseURL?: string;
}): Anthropic {
  if (clientInstance && !options) return clientInstance;

  const apiKey =
    options?.apiKey ??
    process.env.ANTHROPIC_API_KEY ??
    process.env.ANTHROPIC_AUTH_TOKEN;

  if (!apiKey) {
    throw new Error(
      "Missing Anthropic API key. Set ANTHROPIC_API_KEY (or ANTHROPIC_AUTH_TOKEN).",
    );
  }

  const client = new Anthropic({
    apiKey,
    baseURL: options?.baseURL ?? process.env.ANTHROPIC_BASE_URL,
  });

  if (!options) clientInstance = client;
  return client;
}