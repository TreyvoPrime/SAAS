import { commandDefinitions } from "@/bot/commands/definitions";
import { getSettingsView } from "@/lib/settings";
import { readPlatformState, writePlatformState } from "@/lib/store";

export async function seedManagedCommands() {
  const state = await readPlatformState();
  let changed = false;

  for (const command of commandDefinitions) {
    if (!state.commandPreferences[command.key]) {
      state.commandPreferences[command.key] = { enabled: true };
      changed = true;
    }
  }

  if (changed) {
    await writePlatformState(state);
  }
}

export async function getDashboardData() {
  await seedManagedCommands();
  const state = await readPlatformState();

  const settings = await getSettingsView();
  const commands = commandDefinitions
    .map((command) => ({
      id: command.key,
      key: command.key,
      name: command.name,
      description: command.description,
      category: command.category,
      enabled: state.commandPreferences[command.key]?.enabled ?? true
    }))
    .sort((left, right) => left.name.localeCompare(right.name));

  const configuredSecretsCount =
    Number(settings.secrets.botTokenConfigured) + Number(settings.secrets.clientSecretConfigured);

  return {
    settings,
    commands,
    metrics: [
      {
        label: "Bot status",
        value: settings.botStatus === "configured" ? "Ready" : "Needs setup",
        detail: "Credentials and runtime health"
      },
      {
        label: "Managed commands",
        value: String(commands.length),
        detail: "Extensible slash command catalog"
      },
      {
        label: "Startup secrets",
        value: `${configuredSecretsCount}/2`,
        detail: "Stored with local encryption"
      }
    ]
  };
}
