import type Anthropic from "@anthropic-ai/sdk";
import type { AssistantMessage, StreamEvent, UserMessage } from "../../types/message.js";
type MessageInput = UserMessage | AssistantMessage;
export declare function streamMessage(params: {
    messages: MessageInput[];
    system?: string;
    model?: string;
    maxTokens?: number;
    client?: Anthropic;
}): AsyncGenerator<StreamEvent, void, void>;
export {};
//# sourceMappingURL=streaming.d.ts.map