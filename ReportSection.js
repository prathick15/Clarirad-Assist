import React from 'https://esm.sh/react@19.2.0';
import { html } from '../jsx.js';

export function ReportSection({ title, items, emptyText }) {
  return html`
    <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.58]">${title}</h3>
        <span className="rounded-full bg-[hsl(var(--foreground))/0.06] px-2 py-1 text-xs text-[hsl(var(--foreground))/0.68]">${items.length} item${items.length === 1 ? '' : 's'}</span>
      </div>
      ${items.length
        ? html`<ul className="space-y-3">${items.map((item, index) => html`<li key=${`${title}-${index}`} className="rounded-[var(--radius-md)] bg-[hsl(var(--muted))] px-3 py-3 text-sm leading-6 text-[hsl(var(--foreground))/0.82]">${item}</li>`)}</ul>`
        : html`<div className="rounded-[var(--radius-md)] border border-dashed border-[hsl(var(--border))] px-4 py-8 text-center text-sm text-[hsl(var(--foreground))/0.58]">${emptyText}</div>`}
    </section>
  `;
}