import Link from "next/link";
import { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Overview" },
  { href: "/settings", label: "Credentials" },
  { href: "/dashboard/commands", label: "Commands" },
  { href: "/dashboard/modules", label: "Modules" },
  { href: "/dashboard/billing", label: "Premium" }
] as const;

export function DashboardShell({
  title,
  eyebrow,
  children
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="brand-kicker">Discord Bot SaaS</p>
          <h1 className="brand-title">Control surface for your future platform.</h1>
        </div>
        <nav className="nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="content">
        <header className="page-header">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </header>
        {children}
      </main>
    </div>
  );
}
