import React from 'https://esm.sh/react@19.2.0';
import { html } from '../jsx.js';

export function StatCard({ title, value, detail, icon, tone = 'primary' }) {
  const toneClass = tone === 'secondary'
    ? 'from-[hsl(var(--secondary))/0.18] to-[hsl(var(--secondary))/0.04] text-[hsl(var(--secondary))]'
    : tone === 'destructive'
    ? 'from-[hsl(var(--destructive))/0.18] to-[hsl(var(--destructive))/0.04] text-[hsl(var(--destructive))]'
    : 'from-[hsl(var(--primary))/0.18] to-[hsl(var(--primary))/0.04] text-[hsl(var(--primary))]';

  return html`
    <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.94] p-4 shadow-soft transition-all duration-smooth hover:-translate-y-1 hover:shadow-medium">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-[hsl(var(--foreground))/0.64]">${title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">${value}</p>
          <p className="mt-2 text-sm text-[hsl(var(--foreground))/0.68]">${detail}</p>
        </div>
        <div className=${`inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-gradient-to-br ${toneClass}`}>
          ${icon}
        </div>
      </div>
    </div>
  `;
}