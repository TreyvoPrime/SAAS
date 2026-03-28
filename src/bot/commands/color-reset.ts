import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

import { commandDefinitions } from "@/bot/commands/definitions";
import type { BotCommand } from "@/bot/types";
import { clearColorRoles, ensureColorRolePermissions } from "@/bot/utils/color-roles";

const definition = commandDefinitions.find((command) => command.key === "server.color.reset");

export const colorResetCommand: BotCommand = {
  key: definition?.key ?? "server.color.reset",
  name: definition?.name ?? "color-reset",
  description:
    definition?.description ?? "Remove custom color roles and return to default role coloring.",
  category: definition?.category ?? "server",
  builder: new SlashCommandBuilder()
    .setName("color-reset")
    .setDescription("Remove your current custom color role."),
  async handle(interaction: ChatInputCommandInteraction) {
    if (!interaction.inCachedGuild()) {
      await interaction.reply({
        content: "This command only works inside a server.",
        ephemeral: true
      });
      return;
    }

    try {
      await ensureColorRolePermissions(interaction.guild);
      const removed = await clearColorRoles(interaction.member);

      await interaction.reply({
        content: removed
          ? "Your custom color role was removed. Your name color now follows your remaining roles."
          : "You do not have a managed color role to remove.",
        ephemeral: true
      });
    } catch (error) {
      await interaction.reply({
        content: error instanceof Error ? error.message : "Unable to remove the color role.",
        ephemeral: true
      });
    }
  }
};
