import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { commandDefinitions } from "@/bot/commands/definitions";

export type PlatformState = {
  settings: {
    discordApplicationId: string;
    discordPublicKey: string;
    encryptedBotToken: string | null;
    encryptedClientSecret: string | null;
    defaultGuildId: string;
    botStatus: "not_configured" | "partial" | "configured";
  };
  commandPreferences: Record<string, { enabled: boolean }>;
};

const dataDirectory = path.join(process.cwd(), ".data");
const statePath = path.join(dataDirectory, "platform-state.json");

function getDefaultState(): PlatformState {
  return {
    settings: {
      discordApplicationId: "",
      discordPublicKey: "",
      encryptedBotToken: null,
      encryptedClientSecret: null,
      defaultGuildId: "",
      botStatus: "not_configured"
    },
    commandPreferences: Object.fromEntries(
      commandDefinitions.map((command) => [command.key, { enabled: true }])
    )
  };
}

export async function readPlatformState() {
  await mkdir(dataDirectory, { recursive: true });

  try {
    const raw = await readFile(statePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<PlatformState>;
    const defaults = getDefaultState();

    return {
      settings: {
        ...defaults.settings,
        ...parsed.settings
      },
      commandPreferences: {
        ...defaults.commandPreferences,
        ...parsed.commandPreferences
      }
    };
  } catch {
    const initialState = getDefaultState();
    await writePlatformState(initialState);
    return initialState;
  }
}

export async function writePlatformState(state: PlatformState) {
  await mkdir(dataDirectory, { recursive: true });
  await writeFile(statePath, JSON.stringify(state, null, 2), "utf8");
}
