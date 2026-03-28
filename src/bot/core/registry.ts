import { Collection, type ChatInputCommandInteraction } from "discord.js";

import { commandCatalog } from "@/bot/commands/catalog";
import type { BotCommand, BuiltCommand } from "@/bot/types";

export const commandRegistry = new Collection<string, BotCommand>(
  commandCatalog.map((command) => [command.name, command])
);

export function getSerializableCommands(): BuiltCommand[] {
  return commandCatalog.map((command) => command.builder.toJSON());
}

export async function handleSlashCommand(interaction: ChatInputCommandInteraction) {
  const command = commandRegistry.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: "That command is not registered in this bot runtime yet.",
      ephemeral: true
    });
    return;
  }

  await command.handle(interaction);
}
