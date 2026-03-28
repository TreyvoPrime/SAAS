import { NextResponse } from "next/server";

import { getSettingsView, saveSettings } from "@/lib/settings";
import { settingsInputSchema } from "@/lib/settings-schema";

export async function GET() {
  const settings = await getSettingsView();
  return NextResponse.json(settings);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = settingsInputSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid settings payload." },
      { status: 400 }
    );
  }

  await saveSettings(parsed.data);

  return NextResponse.json({ message: "Credentials saved securely." });
}
