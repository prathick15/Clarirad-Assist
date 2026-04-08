import React from 'https://esm.sh/react@19.2.0';
import { html } from '../jsx.js';

export function LoadingSkeleton({ rows = 3 }) {
  return html`
    <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.9] p-4 shadow-soft">
      <div className="animate-pulse space-y-3">
        ${Array.from({ length: rows }).map((_, index) => html`
          <div key=${index} className="h-4 rounded-full bg-[hsl(var(--foreground))/0.08]" style=${{ width: `${88 - index * 9}%` }}></div>
        `)}
      </div>
    </div>
  `;
}