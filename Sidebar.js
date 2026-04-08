import React from 'https://esm.sh/react@19.2.0';
import { LayoutDashboard, FolderHeart, FileText, Shield, ChevronRight } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';

const navItems = [
  { href: '#/dashboard', label: 'Command Center', icon: LayoutDashboard },
  { href: '#/studies', label: 'Study Queue', icon: FolderHeart },
  { href: '#/report', label: 'Structured Report', icon: FileText },
  { href: '#/oversight', label: 'Oversight', icon: Shield }
];

export function Sidebar({ currentRoute }) {
  return html`
    <aside className="w-full md:sticky md:top-24 md:w-72 md:self-start">
      <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-3 shadow-medium backdrop-blur">
        <nav className="grid gap-2">
          ${navItems.map((item) => {
            const Icon = item.icon;
            const active = currentRoute === item.href.replace('#', '');
            return html`
              <a
                key=${item.href}
                href=${item.href}
                className=${`group flex items-center justify-between rounded-[var(--radius-md)] border px-3 py-3 transition-all duration-smooth ${active ? 'border-[hsl(var(--primary))/0.35] bg-[hsl(var(--primary))/0.12] text-[hsl(var(--primary))]' : 'border-transparent bg-transparent text-[hsl(var(--foreground))/0.78] hover:border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]'}`}
              >
                <span className="flex items-center gap-3 font-medium">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-[hsl(var(--background))/0.7]">
                    <${Icon} size=${17} />
                  </span>
                  ${item.label}
                </span>
                <${ChevronRight} size=${16} className="transition-transform duration-smooth group-hover:translate-x-0.5" />
              </a>
            `;
          })}
        </nav>

        <div className="mt-4 rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[linear-gradient(135deg,_hsl(var(--secondary))/0.18,_hsl(var(--primary))/0.08)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.56]">Safety policy</p>
          <p className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))/0.8]">
            Automated findings are draft content only. Report release requires radiologist confirmation, audit logging, and recommendation review.
          </p>
        </div>
      </div>
    </aside>
  `;
}