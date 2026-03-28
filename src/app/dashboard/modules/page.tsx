import { DashboardShell } from "@/components/dashboard-shell";

const placeholders = [
  {
    title: "Server settings",
    body: "Reserve this area for guild-level toggles, moderation defaults, and onboarding behavior."
  },
  {
    title: "Analytics",
    body: "Track command usage, retention, activation funnels, and operational health once telemetry is added."
  },
  {
    title: "Modules",
    body: "Ship optional features as installable modules instead of hard-coding everything into one bot runtime."
  }
];

export default function ModulesPage() {
  return (
    <DashboardShell title="Modules" eyebrow="Future Growth">
      <section className="grid three">
        {placeholders.map((item) => (
          <article className="panel" key={item.title}>
            <p className="section-kicker">{item.title}</p>
            <p className="muted">{item.body}</p>
          </article>
        ))}
      </section>
    </DashboardShell>
  );
}
