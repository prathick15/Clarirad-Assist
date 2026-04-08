import React from 'https://esm.sh/react@19.2.0';
import { Search, WandSparkles, FolderX } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';
import { StudyCard } from '../components/StudyCard.js';

export function StudiesPage() {
  const { state, dispatch } = useStore();
  const [query, setQuery] = React.useState('');
  const [priorityFilter, setPriorityFilter] = React.useState('all');

  const studies = state.studies.filter((study) => {
    const matchesQuery = [study.patientName, study.patientId, study.modality, study.indication].join(' ').toLowerCase().includes(query.toLowerCase());
    const matchesPriority = priorityFilter === 'all' ? true : study.priority === priorityFilter;
    return matchesQuery && matchesPriority;
  });

  return html`
    <div className="grid gap-4 sm:gap-5">
      <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.94] p-4 shadow-soft sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Study queue</h2>
            <p className="mt-1 text-sm text-[hsl(var(--foreground))/0.68]">Triage incoming imaging studies, inspect linked lab context, and trigger draft generation where needed.</p>
          </div>
          <button
            type="button"
            onClick=${() => dispatch({ type: 'RUN_ANALYSIS', id: state.selectedStudyId })}
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[hsl(var(--primary))] px-4 py-3 text-sm font-medium text-white shadow-medium transition-all duration-smooth hover:-translate-y-0.5 hover:opacity-95"
          >
            <${WandSparkles} size=${16} /> Run analysis on selected study
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="pointer-events-none absolute inset-y-0 left-3 inline-flex items-center text-[hsl(var(--foreground))/0.45]"><${Search} size=${16} /></span>
            <input
              value=${query}
              onInput=${(event) => setQuery(event.target.value)}
              placeholder="Search by patient, MRN, modality, or indication"
              className="w-full rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] py-3 pl-10 pr-3 text-sm outline-none transition-all duration-fast placeholder:text-[hsl(var(--foreground))/0.4] focus:border-[hsl(var(--primary))/0.4] focus:ring-2 focus:ring-[hsl(var(--primary))/0.18]"
            />
          </label>
          <select
            value=${priorityFilter}
            onChange=${(event) => setPriorityFilter(event.target.value)}
            className="rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-3 text-sm outline-none focus:border-[hsl(var(--primary))/0.4] focus:ring-2 focus:ring-[hsl(var(--primary))/0.18]"
          >
            <option value="all">All priorities</option>
            <option value="routine">Routine</option>
            <option value="urgent">Urgent</option>
            <option value="stat">Stat</option>
          </select>
        </div>
      </section>

      ${studies.length
        ? html`<div className="grid gap-4 lg:grid-cols-2">${studies.map((study) => html`<${StudyCard} key=${study.id} study=${study} />`)}</div>`
        : html`
          <div className="rounded-[var(--radius-lg)] border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card))/0.7] px-6 py-12 text-center shadow-soft">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[hsl(var(--muted))] text-[hsl(var(--foreground))/0.56]">
              <${FolderX} size=${22} />
            </div>
            <h3 className="mt-4 text-lg font-semibold">No studies match this filter</h3>
            <p className="mt-2 text-sm text-[hsl(var(--foreground))/0.64]">Adjust the search text or priority selection to view available imaging worklists.</p>
          </div>
        `}
    </div>
  `;
}