import { DashboardShell } from "@/components/dashboard-shell";
import { getDashboardData } from "@/lib/dashboard";

export default async function HomePage() {
  const data = await getDashboardData();

  return (
    <DashboardShell title="Overview" eyebrow="SaaS Foundation">
      <section className="grid three">
        {data.metrics.map((metric) => (
          <article className="panel" key={metric.label}>
            <p className="section-kicker">{metric.label}</p>
            <p className="metric-value">{metric.value}</p>
            <p className="muted">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid two" style={{ marginTop: 18 }}>
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="section-kicker">Roadmap-ready</p>
              <h3>Platform expansion lanes</h3>
            </div>
          </div>
          <div className="list">
            {[
              "Admin controls and multi-tenant workspaces",
              "Server settings and premium entitlements",
              "Analytics, audit trails, and automation modules"
            ].map((item) => (
              <div className="list-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="section-kicker">Live command layer</p>
              <h3>First command set</h3>
            </div>
          </div>
          <div className="list">
            {data.commands.map((command) => (
              <div className="list-item" key={command.id}>
                <strong>/{command.name}</strong>
                <p className="muted">{command.description}</p>
                <div className="command-meta">
                  <span>{command.category}</span>
                  <span>{command.enabled ? "Enabled" : "Disabled"}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </DashboardShell>
  );
}
