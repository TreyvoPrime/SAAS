import { DashboardShell } from "@/components/dashboard-shell";
import { namedColorOptions } from "@/lib/color-palette";
import { getDashboardData } from "@/lib/dashboard";

export default async function CommandsPage() {
  const data = await getDashboardData();

  return (
    <DashboardShell title="Command Management" eyebrow="Extensible Catalog">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="section-kicker">Slash Commands</p>
            <h3>Bot and server controls</h3>
          </div>
        </div>
        <div className="list">
          {data.commands.map((command) => (
            <div className="list-item" key={command.id}>
              <strong>/{command.name}</strong>
              <p className="muted">{command.description}</p>
              <div className="command-meta">
                <span>Category: {command.category}</span>
                <span>{command.enabled ? "Enabled for sync" : "Disabled"}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel" style={{ marginTop: 18 }}>
        <div className="panel-header">
          <div>
            <p className="section-kicker">Color Picker Preview</p>
            <h3>Preset member colors</h3>
          </div>
        </div>
        <div className="swatch-grid">
          {namedColorOptions.map((color) => (
            <div className="swatch-card" key={color.key}>
              <span className="swatch-chip" style={{ backgroundColor: color.hex }} />
              <div>
                <strong>
                  {color.emoji} {color.name}
                </strong>
                <p className="muted">{color.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
