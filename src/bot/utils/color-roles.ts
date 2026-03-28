import { Guild, GuildMember, PermissionsBitField, Role } from "discord.js";

import { getNamedColorOption } from "@/lib/color-palette";

const ROLE_PREFIX = "Color:";

function isManagedColorRole(role: Role) {
  return role.name.startsWith(ROLE_PREFIX);
}

export async function ensureColorRolePermissions(guild: Guild) {
  const botMember = guild.members.me;

  if (!botMember?.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
    throw new Error("The bot needs the Manage Roles permission to handle color roles.");
  }
}

export async function assignColorRole(member: GuildMember, colorKey: string) {
  const selectedColor = getNamedColorOption(colorKey);

  if (!selectedColor) {
    throw new Error("Choose one of the supported named colors from the selection list.");
  }

  const guild = member.guild;
  const roleName = `${ROLE_PREFIX}${selectedColor.name}`;
  const existingRole = guild.roles.cache.find((role) => role.name === roleName);

  const role =
    existingRole ??
    (await guild.roles.create({
      name: roleName,
      color: selectedColor.hex,
      mentionable: false,
      hoist: false,
      permissions: []
    }));

  const rolesToRemove = member.roles.cache.filter(isManagedColorRole);

  if (rolesToRemove.size > 0) {
    await member.roles.remove(rolesToRemove);
  }

  await member.roles.add(role);

  return {
    roleName,
    colorName: selectedColor.name,
    colorHex: selectedColor.hex
  };
}

export async function clearColorRoles(member: GuildMember) {
  const rolesToRemove = member.roles.cache.filter(isManagedColorRole);

  if (rolesToRemove.size === 0) {
    return false;
  }

  await member.roles.remove(rolesToRemove);
  return true;
}
