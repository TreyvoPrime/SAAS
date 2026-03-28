import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

import { commandDefinitions } from "@/bot/commands/definitions";
import type { BotCommand } from "@/bot/types";
import { assignColorRole, ensureColorRolePermissions } from "@/bot/utils/color-roles";
import { namedColorOptions } from "@/lib/color-palette";

const definition = commandDefinitions.find((command) => command.key === "server.color.set");

export const colorCommand: BotCommand = {
  key: definition?.key ?? "server.color.set",
  name: definition?.name ?? "color",
  description: definition?.description ?? "Assign a reusable Discord color role to a member.",
  category: definition?.category ?? "server",
  builder: new SlashCommandBuilder()
    .setName("color")
    .setDescription("Assign yourself a color role.")
    .addStringOption((option) =>
      option
        .setName("choice")
        .setDescription("Pick a color from the preset list.")
        .setRequired(true)
        .addChoices(
          ...namedColorOptions.map((color) => ({
            name: `${color.emoji} ${color.name}`,
            value: color.key
          }))
        )
    ),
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
      const choice = interaction.options.getString("choice", true);
      const result = await assignColorRole(interaction.member, choice);

      await interaction.reply({
        content: `Assigned ${result.colorName} (${result.colorHex}) to you using ${result.roleName}.`,
        ephemeral: true
      });
    } catch (error) {
      await interaction.reply({
        content: error instanceof Error ? error.message : "Unable to assign the color role.",
        ephemeral: true
      });
    }
  }
};
