import React from 'https://esm.sh/react@19.2.0';
import { Activity, AlertTriangle, CheckCircle2, Clock3, FileSearch, Stethoscope } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';

function statusMeta(status) {
  if (status === 'approved') return { label: 'Approved', icon: CheckCircle2, cls: 'bg-[hsl(var(--secondary))/0.12] text-[hsl(var(--secondary))]' };
  if (status === 'ready_for_review') return { label: 'Ready for review', icon: FileSearch, cls: 'bg-[hsl(var(--primary))/0.12] text-[hsl(var(--primary))]' };
  if (status === 'needs_revision') return { label: 'Needs revision', icon: AlertTriangle, cls: 'bg-[hsl(var(--destructive))/0.12] text-[hsl(var(--destructive))]' };
  if (status === 'queued') return { label: 'Queued', icon: Clock3, cls: 'bg-[hsl(var(--foreground))/0.08] text-[hsl(var(--foreground))/0.7]' };
  return { label: 'Draft generated', icon: Activity, cls: 'bg-[hsl(var(--primary))/0.12] text-[hsl(var(--primary))]' };
}

function priorityClass(priority) {
  if (priority === 'stat') return 'bg-[hsl(var(--destructive))/0.12] text-[hsl(var(--destructive))]';
  if (priority === 'urgent') return 'bg-[hsl(var(--primary))/0.12] text-[hsl(var(--primary))]';
  return 'bg-[hsl(var(--secondary))/0.12] text-[hsl(var(--secondary))]';
}

export function StudyCard({ study }) {
  const { state, dispatch } = useStore();
  const meta = statusMeta(study.status);
  const MetaIcon = meta.icon;
  const selected = state.selectedStudyId === study.id;

  return html`
    <button
      type="button"
      onClick=${() => dispatch({ type: 'SELECT_STUDY', id: study.id })}
      className=${`w-full rounded-[var(--radius-lg)] border p-4 text-left shadow-soft transition-all duration-smooth hover:-translate-y-1 hover:shadow-medium ${selected ? 'border-[hsl(var(--primary))/0.4] bg-[hsl(var(--primary))/0.08]' : 'border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92]'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold">${study.patientName}</h3>
            <span className=${`inline-flex rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${priorityClass(study.priority)}`}>${study.priority}</span>
          </div>
          <p className="mt-1 text-sm text-[hsl(var(--foreground))/0.64]">${study.patientId} · ${study.modality}</p>
        </div>
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[hsl(var(--muted))] text-[hsl(var(--foreground))/0.7]">
          <${Stethoscope} size=${18} />
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[hsl(var(--foreground))/0.8]">${study.indication}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className=${`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${meta.cls}`}>
          <${MetaIcon} size=${13} /> ${meta.label}
        </span>
        <span className="inline-flex rounded-full bg-[hsl(var(--foreground))/0.06] px-2.5 py-1 text-xs text-[hsl(var(--foreground))/0.7]">
          ${new Date(study.examDate).toLocaleString()}
        </span>
      </div>
    </button>
  `;
}