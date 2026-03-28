import { SlashCommandBuilder } from "discord.js";

import type { BotCommand } from "@/bot/types";
import { commandDefinitions } from "@/bot/commands/definitions";

const definition = commandDefinitions.find((command) => command.key === "bot.status");

export const botStatusCommand: BotCommand = {
  key: definition?.key ?? "bot.status",
  name: definition?.name ?? "bot-status",
  description: definition?.description ?? "Show the operational status of the bot foundation.",
  category: definition?.category ?? "bot",
  builder: new SlashCommandBuilder()
    .setName("bot-status")
    .setDescription("Show the current bot runtime status."),
  async handle(interaction) {
    await interaction.reply({
      content: "Bot foundation is online. More SaaS-aware health checks can plug in here next.",
      ephemeral: true
    });
  }
};
