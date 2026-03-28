import { DashboardShell } from "@/components/dashboard-shell";

export default function BillingPage() {
  return (
    <DashboardShell title="Premium Hooks" eyebrow="Subscription Ready">
      <section className="grid two">
        <article className="panel">
          <p className="section-kicker">Plan scaffolding</p>
          <h3>Subscription-aware architecture</h3>
          <p className="muted">
            Add usage limits, plan entitlements, and billing adapters here without changing the bot
            command layer.
          </p>
        </article>
        <article className="panel">
          <p className="section-kicker">Expansion path</p>
          <h3>Premium feature gates</h3>
          <p className="muted">
            This surface is ready for feature flags, tenant billing status, and premium-only modules.
          </p>
        </article>
      </section>
    </DashboardShell>
  );
}
