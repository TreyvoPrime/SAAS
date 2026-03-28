import { commandDefinitions } from "@/bot/commands/definitions";
import { botStatusCommand } from "@/bot/commands/bot-status";
import { colorCommand } from "@/bot/commands/color";
import { colorResetCommand } from "@/bot/commands/color-reset";

export const commandCatalog = [botStatusCommand, colorCommand, colorResetCommand];
export const commandMetadataCatalog = commandDefinitions;
