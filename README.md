# Discord Bot SaaS Foundation

This repository now provides a SaaS-ready starting point for a Discord bot platform:

- secure credential storage for Discord app startup settings
- encrypted local config storage that can later be swapped for a database
- a dashboard shell for bot management and future admin tooling
- a modular slash-command framework
- an initial role-based color workflow that respects Discord role mechanics

## Stack

- Next.js App Router
- TypeScript
- File-backed encrypted settings store
- Discord.js

## Environment

Copy [.env.example](C:\Users\trey2\Documents\New project\.env.example) to `.env` and set:

- `SETTINGS_ENCRYPTION_KEY`
- optional `DISCORD_CLIENT_SECRET`
- optional `DISCORD_DEFAULT_GUILD_ID`

Use a long random value for `SETTINGS_ENCRYPTION_KEY`. Bot tokens and client secrets are encrypted before being stored in the local config store.

## Setup

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), then visit `/settings` to save:

- Discord Application ID
- Discord Public Key
- Discord Bot Token
- optional Discord Client Secret
- optional default Guild ID for command registration

## Commands

The initial command catalog lives in [src/bot/commands](C:\Users\trey2\Documents\New project\src\bot\commands):

- `/bot-status`
- `/color`
- `/color-reset`

The color workflow is role-based:

1. A hex color is provided by the user.
2. The bot creates or reuses a role named like `Color:#FF5733`.
3. Existing managed color roles are removed from the member.
4. The new role is assigned.
5. `/color-reset` removes managed color roles and restores normal role-driven coloring.

## Command Registration

After saving credentials:

```powershell
npm run bot:register
```

If `DISCORD_DEFAULT_GUILD_ID` or the saved default guild is present, commands register to that guild for fast iteration. Otherwise they register globally.

## Architecture

- [src/app](C:\Users\trey2\Documents\New project\src\app): frontend pages and API routes
- [src/components](C:\Users\trey2\Documents\New project\src\components): dashboard UI building blocks
- [src/lib](C:\Users\trey2\Documents\New project\src\lib): config, encryption, storage, and settings services
- [src/bot](C:\Users\trey2\Documents\New project\src\bot): Discord runtime and modular commands
- [.data/platform-state.json](C:\Users\trey2\Documents\New project\.data\platform-state.json): generated local state file for settings and command preferences

## Next Expansion Ideas

- tenant-aware admin panel
- premium plans and entitlements
- analytics pipelines
- per-server feature toggles
- module marketplace or installable bot features
