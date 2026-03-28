import { createBotClient } from "../src/bot/core/client";

async function main() {
  await createBotClient();
  console.log("Bot runtime started.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
