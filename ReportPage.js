import React from 'https://esm.sh/react@19.2.0';
import { FilePenLine, Beaker, CircleAlert, BadgeCheck, SendHorizonal } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';
import { ReportSection } from '../components/ReportSection.js';

export function ReportPage() {
  const { state, dispatch } = useStore();
  const [note, setNote] = React.useState('Approved after confirming findings, impression, and recommendation wording.');
  const study = state.studies.find((item) => item.id === state.selectedStudyId);

  if (!study) {
    return html`<div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 text-center">No study selected.</div>`;
  }

  return html`
    <div className="grid gap-4 sm:gap-5">
      <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.94] p-5 shadow-medium">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--primary))/0.12] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--primary))]">
                <${FilePenLine} size=${12} /> Structured report draft
              </span>
              <span className="inline-flex rounded-full bg-[hsl(var(--secondary))/0.12] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--secondary))]">
                Confidence ${Math.round(study.confidence * 100)}%
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">${study.patientName} · ${study.modality}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-[hsl(var(--foreground))/0.72]">${study.imageSummary}</p>
          </div>
          <div className="grid gap-2 rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))/0.8] p-4 text-sm shadow-soft">
            <div><span className="text-[hsl(var(--foreground))/0.56]">Patient ID:</span> ${study.patientId}</div>
            <div><span className="text-[hsl(var(--foreground))/0.56]">Site:</span> ${study.location}</div>
            <div><span className="text-[hsl(var(--foreground))/0.56]">Exam time:</span> ${new Date(study.examDate).toLocaleString()}</div>
            <div><span className="text-[hsl(var(--foreground))/0.56]">Reviewer:</span> ${study.oversight.reviewer}</div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.85fr]">
        <div className="grid gap-4">
          <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[hsl(var(--foreground))/0.58]">Clinical indication</h3>
            <p className="mt-3 text-sm leading-7 text-[hsl(var(--foreground))/0.8]">${study.indication}</p>
          </section>
          <${ReportSection} title="Findings" items=${study.findings} emptyText="No generated findings yet. Run analysis from the study queue." />
          <${ReportSection} title="Impression" items=${study.impression} emptyText="Impression will appear after the agent completes image and lab synthesis." />
          <${ReportSection} title="Recommendations" items=${study.recommendations} emptyText="Recommendations are generated only when clinically justified and must be validated by the reviewer." />
        </div>

        <div className="grid gap-4 self-start">
          <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-4 shadow-soft">
            <div className="flex items-center gap-2">
              <${Beaker} size=${16} className="text-[hsl(var(--secondary))]" />
              <h3 className="text-base font-semibold">Linked laboratory results</h3>
            </div>
            <div className="mt-4 space-y-3">
              ${study.labs.map((lab) => html`
                <div key=${lab.name} className="flex items-center justify-between rounded-[var(--radius-md)] bg-[hsl(var(--muted))] px-3 py-3">
                  <div>
                    <p className="text-sm font-medium">${lab.name}</p>
                    <p className="text-xs text-[hsl(var(--foreground))/0.58]">Integrated into agent reasoning</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">${lab.value} ${lab.unit}</p>
                    <p className="text-xs ${lab.flag === 'high' ? 'text-[hsl(var(--destructive))]' : lab.flag === 'low' ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--secondary))]'}">${lab.flag}</p>
                  </div>
                </div>
              `)}
            </div>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-4 shadow-soft">
            <div className="flex items-center gap-2">
              <${CircleAlert} size=${16} className="text-[hsl(var(--primary))]" />
              <h3 className="text-base font-semibold">Radiologist action</h3>
            </div>
            <textarea
              value=${note}
              onInput=${(event) => setNote(event.target.value)}
              rows="5"
              className="mt-4 w-full rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-3 text-sm outline-none transition-all duration-fast focus:border-[hsl(var(--primary))/0.4] focus:ring-2 focus:ring-[hsl(var(--primary))/0.18]"
            ></textarea>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick=${() => dispatch({ type: 'REQUEST_EDITS', id: study.id, note })}
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm font-medium transition-all duration-smooth hover:-translate-y-0.5 hover:bg-[hsl(var(--muted))]"
              >
                <${SendHorizonal} size=${16} /> Request edits
              </button>
              <button
                type="button"
                onClick=${() => dispatch({ type: 'APPROVE_REPORT', id: study.id, note })}
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[hsl(var(--secondary))] px-4 py-3 text-sm font-medium text-white shadow-medium transition-all duration-smooth hover:-translate-y-0.5 hover:opacity-95"
              >
                <${BadgeCheck} size=${16} /> Approve report
              </button>
            </div>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--destructive))/0.06] p-4 shadow-soft">
            <p className="text-sm font-semibold text-[hsl(var(--destructive))]">Clinical safety note</p>
            <p className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))/0.78]">
              This interface demonstrates workflow orchestration only. Diagnostic output is not a substitute for physician judgment and should never be released without qualified review.
            </p>
          </section>
        </div>
      </div>
    </div>
  `;
}