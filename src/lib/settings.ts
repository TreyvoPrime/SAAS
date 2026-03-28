import { decryptValue, encryptValue, maskSecret } from "@/lib/crypto";
import { env } from "@/lib/env";
import { settingsInputSchema, type SettingsInput } from "@/lib/settings-schema";
import { readPlatformState, writePlatformState } from "@/lib/store";

export async function getBotSettingsRecord() {
  const state = await readPlatformState();

  if (!state.settings.encryptedClientSecret && env.DISCORD_CLIENT_SECRET) {
    state.settings.encryptedClientSecret = encryptValue(env.DISCORD_CLIENT_SECRET);
    await writePlatformState(state);
  }

  if (!state.settings.defaultGuildId && env.DISCORD_DEFAULT_GUILD_ID) {
    state.settings.defaultGuildId = env.DISCORD_DEFAULT_GUILD_ID;
    await writePlatformState(state);
  }

  return state.settings;
}

export async function getSettingsView() {
  const record = await getBotSettingsRecord();
  const decryptedBotToken = decryptValue(record.encryptedBotToken ?? null);
  const decryptedClientSecret = decryptValue(record.encryptedClientSecret ?? null);

  return {
    discordApplicationId: record.discordApplicationId,
    discordPublicKey: record.discordPublicKey,
    defaultGuildId: record.defaultGuildId,
    secrets: {
      botTokenConfigured: Boolean(decryptedBotToken),
      botTokenPreview: maskSecret(decryptedBotToken),
      clientSecretConfigured: Boolean(decryptedClientSecret),
      clientSecretPreview: maskSecret(decryptedClientSecret)
    },
    botStatus: record.botStatus
  };
}

export async function saveSettings(input: SettingsInput) {
  const parsed = settingsInputSchema.parse(input);
  const state = await readPlatformState();
  const existing = state.settings;

  const encryptedBotToken = parsed.discordBotToken
    ? encryptValue(parsed.discordBotToken)
    : existing.encryptedBotToken ?? null;

  const encryptedClientSecret = parsed.discordClientSecret
    ? encryptValue(parsed.discordClientSecret)
    : existing.encryptedClientSecret ?? null;

  const status =
    parsed.discordApplicationId && parsed.discordPublicKey && encryptedBotToken
      ? "configured"
      : parsed.discordApplicationId || parsed.discordPublicKey || encryptedBotToken
        ? "partial"
        : "not_configured";

  state.settings = {
    discordApplicationId: parsed.discordApplicationId,
    discordPublicKey: parsed.discordPublicKey,
    encryptedBotToken,
    encryptedClientSecret,
    defaultGuildId: parsed.defaultGuildId,
    botStatus: status
  };

  await writePlatformState(state);

  return getSettingsView();
}

export async function getRuntimeCredentials() {
  const record = await getBotSettingsRecord();

  return {
    applicationId: record.discordApplicationId,
    publicKey: record.discordPublicKey,
    botToken: decryptValue(record.encryptedBotToken),
    clientSecret: decryptValue(record.encryptedClientSecret),
    defaultGuildId: record.defaultGuildId
  };
}
