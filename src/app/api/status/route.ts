import { NextResponse } from "next/server";

import { getDashboardData } from "@/lib/dashboard";

export async function GET() {
  const data = await getDashboardData();

  return NextResponse.json({
    metrics: data.metrics,
    commandCount: data.commands.length,
    status: data.settings.botStatus
  });
}
