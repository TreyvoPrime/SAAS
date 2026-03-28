import type {
  ChatInputCommandInteraction,
  RESTPostAPIChatInputApplicationCommandsJSONBody
} from "discord.js";

export type BotCommand = {
  key: string;
  name: string;
  description: string;
  category: "server" | "bot" | "premium";
  builder: {
    toJSON: () => RESTPostAPIChatInputApplicationCommandsJSONBody;
  };
  handle: (interaction: ChatInputCommandInteraction) => Promise<void>;
};

export type BuiltCommand = RESTPostAPIChatInputApplicationCommandsJSONBody;
