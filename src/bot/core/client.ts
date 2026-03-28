import { Client, Events, GatewayIntentBits, Interaction } from "discord.js";

import { handleSlashCommand } from "@/bot/core/registry";
import { getRuntimeCredentials } from "@/lib/settings";

export async function createBotClient() {
  const credentials = await getRuntimeCredentials();

  if (!credentials.botToken) {
    throw new Error("Bot token is missing. Save credentials in the dashboard before starting the bot.");
  }

  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
  });

  client.once(Events.ClientReady, (readyClient) => {
    console.log(`Discord bot ready as ${readyClient.user.tag}`);
  });

  client.on(Events.InteractionCreate, async (interaction: Interaction) => {
    if (!interaction.isChatInputCommand()) {
      return;
    }

    await handleSlashCommand(interaction);
  });

  await client.login(credentials.botToken);

  return client;
}
