import { REST, Routes } from "discord.js";

import { getSerializableCommands } from "../src/bot/core/registry";
import { getRuntimeCredentials } from "../src/lib/settings";

async function main() {
  const credentials = await getRuntimeCredentials();

  if (!credentials.applicationId || !credentials.botToken) {
    throw new Error("Save the Application ID and Bot Token before registering commands.");
  }

  const rest = new REST({ version: "10" }).setToken(credentials.botToken);
  const route = credentials.defaultGuildId
    ? Routes.applicationGuildCommands(credentials.applicationId, credentials.defaultGuildId)
    : Routes.applicationCommands(credentials.applicationId);

  await rest.put(route, { body: getSerializableCommands() });

  console.log("Commands registered successfully.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
