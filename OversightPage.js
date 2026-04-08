import React from 'https://esm.sh/react@19.2.0';
import { ShieldCheck, FileClock, Microscope, ScanSearch } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';

export function OversightPage() {
  const { state } = useStore();
  const selected = state.studies.find((study) => study.id === state.selectedStudyId);

  return html`
    <div className="grid gap-4 sm:gap-5">
      <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.94] p-5 shadow-soft">
        <h2 className="text-xl font-semibold tracking-tight">Oversight and audit controls</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-[hsl(var(--foreground))/0.72]">
          Every generated draft is traceable to source inputs, confidence signals, and a named reviewer. High-acuity studies remain review-locked, and recommendation text is visible as a separate decision aid rather than auto-finalized output.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-soft">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[hsl(var(--primary))/0.12] text-[hsl(var(--primary))]"><${ShieldCheck} size=${18} /></div>
          <h3 className="mt-4 text-lg font-semibold">Human sign-off required</h3>
          <p className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))/0.72]">Release status remains blocked until a radiologist explicitly approves the report.</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-soft">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[hsl(var(--secondary))/0.12] text-[hsl(var(--secondary))]"><${Microscope} size=${18} /></div>
          <h3 className="mt-4 text-lg font-semibold">Multimodal traceability</h3>
          <p className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))/0.72]">Imaging observations and laboratory inputs are shown together to support transparent validation.</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-soft">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[hsl(var(--destructive))/0.12] text-[hsl(var(--destructive))]"><${FileClock} size=${18} /></div>
          <h3 className="mt-4 text-lg font-semibold">Audit history</h3>
          <p className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))/0.72]">Approval and revision actions are appended to the activity stream for later review.</p>
        </div>
      </div>

      ${selected ? html`
        <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-medium">
          <div className="flex items-center gap-2">
            <${ScanSearch} size=${18} className="text-[hsl(var(--primary))]" />
            <h3 className="text-lg font-semibold">Selected study oversight snapshot</h3>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-[var(--radius-md)] bg-[hsl(var(--muted))] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.56]">Reviewer</p>
              <p className="mt-2 text-base font-semibold">${selected.oversight.reviewer}</p>
              <p className="mt-1 text-sm text-[hsl(var(--foreground))/0.68]">Current state: ${selected.oversight.state}</p>
            </div>
            <div className="rounded-[var(--radius-md)] bg-[hsl(var(--muted))] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.56]">Model confidence</p>
              <p className="mt-2 text-base font-semibold">${Math.round(selected.confidence * 100)}%</p>
              <p className="mt-1 text-sm text-[hsl(var(--foreground))/0.68]">Status: ${selected.status.replaceAll('_', ' ')}</p>
            </div>
          </div>
          <div className="mt-4 rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))/0.75] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.56]">Reviewer note</p>
            <p className="mt-2 text-sm leading-7 text-[hsl(var(--foreground))/0.8]">${selected.oversight.notes}</p>
          </div>
        </section>
      ` : ''}
    </div>
  `;
}