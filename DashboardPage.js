import React from 'https://esm.sh/react@19.2.0';
import { BrainCircuit, FlaskConical, ShieldAlert, TimerReset } from 'https://esm.sh/lucide-react@0.511.0?deps=react@19.2.0';
import { html } from '../jsx.js';
import { useStore } from '../store.js';
import { StatCard } from '../components/StatCard.js';
import { LoadingSkeleton } from '../components/LoadingSkeleton.js';

export function DashboardPage() {
  const { state } = useStore();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const approved = state.studies.filter((study) => study.status === 'approved').length;
  const review = state.studies.filter((study) => study.oversight.state === 'in_review' || study.oversight.state === 'pending_signoff').length;
  const avgConfidence = Math.round(state.studies.filter((study) => study.confidence > 0).reduce((sum, study) => sum + study.confidence, 0) / Math.max(1, state.studies.filter((study) => study.confidence > 0).length) * 100);
  const labLinked = state.studies.reduce((sum, study) => sum + study.labs.length, 0);

  if (loading) {
    return html`
      <div className="grid gap-4">
        <${LoadingSkeleton} rows=${4} />
        <${LoadingSkeleton} rows=${5} />
      </div>
    `;
  }

  return html`
    <div className="grid gap-4 sm:gap-5">
      <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[linear-gradient(135deg,_hsl(var(--primary))/0.16,_hsl(var(--card))_50%,_hsl(var(--secondary))/0.12)] p-5 shadow-medium sm:p-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--foreground))/0.58]">Command center</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Automated image analysis with protected clinical oversight</h2>
          <p className="mt-3 text-sm leading-7 text-[hsl(var(--foreground))/0.75] sm:text-base">
            The agent correlates imaging features, laboratory values, and indication text to assemble a structured draft. Every report remains gated behind radiologist review, sign-off logging, and recommendation validation before release.
          </p>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <${StatCard}
          title="Average AI confidence"
          value=${`${avgConfidence}%`}
          detail="Across studies with completed analysis"
          icon=${html`<${BrainCircuit} size=${20} />`}
          tone="primary"
        />
        <${StatCard}
          title="Linked lab signals"
          value=${String(labLinked)}
          detail="Structured values integrated into drafts"
          icon=${html`<${FlaskConical} size=${20} />`}
          tone="secondary"
        />
        <${StatCard}
          title="Awaiting review"
          value=${String(review)}
          detail="Studies requiring radiologist confirmation"
          icon=${html`<${ShieldAlert} size=${20} />`}
          tone="destructive"
        />
        <${StatCard}
          title="Approved reports"
          value=${String(approved)}
          detail="Finalized and signed by a radiologist"
          icon=${html`<${TimerReset} size=${20} />`}
          tone="primary"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
        <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">Recent system activity</h3>
            <a href="#/studies" className="text-sm font-medium text-[hsl(var(--primary))] transition-opacity hover:opacity-80">Open queue</a>
          </div>
          <div className="mt-4 space-y-3">
            ${state.activity.map((item) => html`
              <div key=${item.id} className="rounded-[var(--radius-md)] border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm leading-6 text-[hsl(var(--foreground))/0.82]">${item.text}</p>
                  <span className="shrink-0 text-xs text-[hsl(var(--foreground))/0.56]">${new Date(item.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            `)}
          </div>
        </section>

        <section className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))/0.92] p-5 shadow-soft">
          <h3 className="text-lg font-semibold">Model safeguards</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-[hsl(var(--foreground))/0.8]">
            <div className="rounded-[var(--radius-md)] bg-[hsl(var(--primary))/0.08] p-4">
              Draft text is clearly labeled as machine-generated until approved by a licensed radiologist.
            </div>
            <div className="rounded-[var(--radius-md)] bg-[hsl(var(--secondary))/0.1] p-4">
              Recommendation language is separated from findings to reduce accidental overstatement of certainty.
            </div>
            <div className="rounded-[var(--radius-md)] bg-[hsl(var(--destructive))/0.08] p-4">
              Stat and urgent studies remain escalation-gated and cannot bypass human overread.
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}