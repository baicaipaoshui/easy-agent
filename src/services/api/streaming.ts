import type Anthropic from "@anthropic-ai/sdk";

import { DEFAULT_MAX_TOKENS, DEFAULT_MODEL, getAnthropicClient } from "./client.js";
import type { AssistantMessage, StreamEvent, UserMessage } from "../../types/message.js";

type MessageInput = UserMessage | AssistantMessage;

export async function* streamMessage(params: {
  messages: MessageInput[];
  system?: string;
  model?: string;
  maxTokens?: number;
  client?: Anthropic;
}): AsyncGenerator<StreamEvent, void, void> {
  const client = params.client ?? getAnthropicClient();

  const stream = await client.messages.create({
    model: params.model ?? DEFAULT_MODEL,
    max_tokens: params.maxTokens ?? DEFAULT_MAX_TOKENS,
    system: params.system,
    messages: params.messages as Anthropic.MessageParam[],
    stream: true,
  });

  let inputTokens = 0;
  let outputTokens = 0;

  for await (const event of stream) {
    if (event.type === "message_start") {
      inputTokens = event.message.usage.input_tokens;
      outputTokens = event.message.usage.output_tokens;
      yield { type: "message_start" };
      continue;
    }

    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      yield { type: "text_delta", text: event.delta.text };
      continue;
    }

    if (event.type === "message_delta") {
      outputTokens = event.usage.output_tokens;
      continue;
    }

    if (event.type === "message_stop") {
      yield {
        type: "message_done",
        usage: { inputTokens, outputTokens },
      };
    }
  }
}
