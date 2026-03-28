import { z } from "zod";

export const settingsInputSchema = z.object({
  discordApplicationId: z.string().min(1, "Application ID is required."),
  discordPublicKey: z.string().min(1, "Public key is required."),
  discordBotToken: z.string().optional().default(""),
  discordClientSecret: z.string().optional().default(""),
  defaultGuildId: z.string().optional().default("")
});

export type SettingsInput = z.infer<typeof settingsInputSchema>;
