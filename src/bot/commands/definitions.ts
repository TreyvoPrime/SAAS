export type CommandDefinition = {
  key: string;
  name: string;
  description: string;
  category: "server" | "bot" | "premium";
};

export const commandDefinitions: CommandDefinition[] = [
  {
    key: "bot.status",
    name: "bot-status",
    description: "Show the operational status of the bot foundation.",
    category: "bot"
  },
  {
    key: "server.color.set",
    name: "color",
    description: "Choose a named color from a preset list for your role color.",
    category: "server"
  },
  {
    key: "server.color.reset",
    name: "color-reset",
    description: "Remove custom color roles and return to default role coloring.",
    category: "server"
  }
];
