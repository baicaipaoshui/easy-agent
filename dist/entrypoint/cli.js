#!/usr/bin/env node
import "dotenv/config";
import { streamMessage } from "../services/api/streaming.js";
const VERSION = "0.1.0";
async function main() {
    if (process.argv.includes("--version") || process.argv.includes("-v")) {
        console.log(`easy-agent v${VERSION}`);
        process.exit(0);
    }
    console.log("正在连接 LLM，请稍候...\n");
    const gen = streamMessage({
        messages: [{ role: "user", content: "用一句话解释什么是 Agentic Loop" }],
        system: "You are a helpful assistant. Reply in Chinese.",
    });
    let result;
    while (true) {
        const { value, done } = await gen.next();
        if (done) {
            result = value;
            break;
        }
        switch (value.type) {
            case "text_delta": // 对应 message.ts 里的 StreamTextEvent
                process.stdout.write(value.text); // 逐字输出到终端
                break;
            case "message_done":
                console.log(`\n\n[Tokens: ${value.usage?.inputTokens || 0} in / ${value.usage?.outputTokens || 0} out]`);
                break;
        }
    }
}
main();
//# sourceMappingURL=cli.js.map