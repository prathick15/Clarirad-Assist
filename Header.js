import React from 'https://esm.sh/react@19.2.0';
import { ShieldCheck, MoonStar, SunMedium, Bell, Sparkles } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';

export function Header() {
  const { state, dispatch } = useStore();
  const user = state.session.user;
  const urgentCount = state.studies.filter((study) => study.priority === 'urgent' || study.priority === 'stat').length;

  return html`
    <header className="sticky top-0 z-20 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))/0.88] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[linear-gradient(135deg,_hsl(var(--primary)),_hsl(var(--secondary)))] text-white shadow-medium">
            <${ShieldCheck} size=${20} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-lg font-semibold tracking-tight">Clarity Report AI</h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-1 text-[11px] font-medium text-[hsl(var(--muted-foreground, var(--foreground)))]">
                <${Sparkles} size=${12} /> Radiologist-in-the-loop
              </span>
            </div>
            <p className="truncate text-sm text-[hsl(var(--foreground))/0.68]">Automated findings synthesis for imaging and lab context</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-right shadow-soft sm:block">
            <p className="text-xs text-[hsl(var(--foreground))/0.62]">Signed in</p>
            <p className="text-sm font-medium">${user.name}</p>
            <p className="text-xs text-[hsl(var(--foreground))/0.62]">${user.role}</p>
          </div>

          <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 shadow-soft">
            <${Bell} size=${16} />
            <span className="text-sm font-medium">${urgentCount} priority</span>
          </div>

          <button
            type="button"
            aria-label="Toggle theme"
            onClick=${() => dispatch({ type: 'SET_THEME', theme: state.theme === 'dark' ? 'light' : 'dark' })}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-soft transition-all duration-smooth hover:-translate-y-0.5 hover:shadow-medium"
          >
            ${state.theme === 'dark' ? html`<${SunMedium} size=${18} />` : html`<${MoonStar} size=${18} />`}
          </button>
        </div>
      </div>
    </header>
  `;
}