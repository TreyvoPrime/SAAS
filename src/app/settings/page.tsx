import { DashboardShell } from "@/components/dashboard-shell";
import { SettingsForm } from "@/components/settings-form";
import { getSettingsView } from "@/lib/settings";

export default async function SettingsPage() {
  const settings = await getSettingsView();

  return (
    <DashboardShell title="Credentials" eyebrow="Secure Setup">
      <SettingsForm initialData={settings} />
    </DashboardShell>
  );
}
