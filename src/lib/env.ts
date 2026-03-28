import { z } from "zod";

const envSchema = z.object({
  SETTINGS_ENCRYPTION_KEY: z.string().min(32),
  DISCORD_CLIENT_SECRET: z.string().optional(),
  DISCORD_DEFAULT_GUILD_ID: z.string().optional()
});

export const env = envSchema.parse({
  SETTINGS_ENCRYPTION_KEY: process.env.SETTINGS_ENCRYPTION_KEY,
  DISCORD_CLIENT_SECRET: process.env.DISCORD_CLIENT_SECRET,
  DISCORD_DEFAULT_GUILD_ID: process.env.DISCORD_DEFAULT_GUILD_ID
});
