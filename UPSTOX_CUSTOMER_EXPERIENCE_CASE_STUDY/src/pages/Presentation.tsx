import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, StickyNote } from 'lucide-react';
import { PageHeader, Section, Callout, Tag } from '../components/ui';
import { DATA, rate } from '../lib/data';

const inScope = DATA.filter((r) => ['insufficient_funds', 'price_out_of_range', 'unknown'].includes(r.reason));
const c = inScope.filter((r) => r.variant === 'control');
const t = inScope.filter((r) => r.variant === 'treatment');
const p = (v: number) => (v * 100).toFixed(1) + '%';

type Slide = { kicker: string; title: string; body: ReactNode; notes: string };

const SLIDES: Slide[] = [
  { kicker: 'Independent fintech product case study', title: 'Upstox Customer Experience Improvement', body: <><p className="text-2xl text-ink-2">Helping customers understand rejected orders — and safely recover.</p><p className="mt-8 text-base text-muted">2nd-year B.Tech student · Kalasalingam University · Educational concept, not affiliated with Upstox</p></>, notes: 'Introduce yourself in one line. Say upfront: independent concept, synthetic data, focused on one customer moment.' },
  { kicker: 'Ground rules', title: 'What’s real and what isn’t', body: <ul className="space-y-3 text-xl"><li>✅ General market concepts (funds checks, price bands)</li><li>🟡 Hypotheses about customer struggles — untested</li><li>🔵 Synthetic data, fictional personas, illustrative results</li><li>❌ No access to Upstox data, systems or customers</li></ul>, notes: 'This builds trust. Interviewers value candour about evidence.' },
  { kicker: 'Problem (hypothesis)', title: 'A rejection can leave customers stuck', body: <p className="text-2xl leading-relaxed">Customers may not understand <b>why</b> an order was rejected or <b>what to do next</b> — risking repeated failures, support contacts, duplicate-order worries and lost trust.</p>, notes: 'Explain the 5 Whys briefly: code → no translation → not measured.' },
  { kicker: 'Who', title: 'Three fictional personas', body: <div className="grid gap-4 md:grid-cols-3">{[['Priya, 22', 'First-time investor — needs reassurance'], ['Rahul, 31', 'Active trader — needs speed & numbers'], ['Meena, 52', 'Occasional investor — needs simple language']].map(([a, b]) => <div key={a} className="rounded-xl border-2 border-ink bg-paper p-4"><div className="font-display text-xl font-bold">{a}</div><div className="mt-1 text-ink-2">{b}</div></div>)}</div>, notes: 'Mention these are proto-personas to be validated by interviews.' },
  { kicker: 'Journey', title: 'The valley is the minute after rejection', body: <p className="text-2xl leading-relaxed">Lowest point (hypothesised): <b>“Did my money go? Should I press again?”</b> — uncertainty about status, reason and next step.</p>, notes: 'Show the emotion curve from module 05 if presenting live.' },
  { kicker: 'Solution', title: 'What happened → Why → What now', body: <div className="grid gap-4 md:grid-cols-3">{[['Reassure', '“Your order wasn’t placed. No money deducted.”'], ['Explain', 'Specific reason with numbers: required vs available, allowed range'], ['Guide', 'Safe one-tap fixes, order-book check, help with reference, neutral cancel']].map(([a, b]) => <div key={a} className="rounded-xl bg-safe-soft p-4"><div className="font-display text-xl font-bold text-safe">{a}</div><div className="mt-1 text-ink-2">{b}</div></div>)}</div>, notes: 'Live-demo module 07 here: insufficient funds then unknown reason.' },
  { kicker: 'Safety by design', title: 'Help without pushing', body: <ul className="space-y-3 text-xl"><li>Never auto-resubmit; customer always confirms</li><li>Retry gated behind order-book check for unknown reasons</li><li>Never suggest riskier products to bypass funds checks</li><li>“Informed cancel” counts as success</li></ul>, notes: 'This is the most PM-mature part — emphasise customer protection over volume.' },
  { kicker: 'Measurement', title: 'Primary metric: Informed Recovery Rate', body: <><p className="text-xl">Accepted corrected order <b>or</b> informed cancel within 15 min ÷ in-scope rejections.</p><p className="mt-4 text-lg text-ink-2">Guardrails: support contacts, rapid repeat failures, switches to leveraged products, latency. A/B test, user-level randomisation, ≥ 2 weeks.</p></>, notes: 'Mention the sample-size calculator and pre-registered decision rule.' },
  { kicker: 'Synthetic simulation', title: 'How I’d read the results', body: <><div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl bg-paper p-5"><div className="text-sm text-muted">Recovery within 15 min — control</div><div className="font-display text-5xl font-extrabold">{p(rate(c, (r) => r.recovered_15m))}</div></div><div className="rounded-xl bg-safe-soft p-5"><div className="text-sm text-muted">Recovery within 15 min — treatment</div><div className="font-display text-5xl font-extrabold text-safe">{p(rate(t, (r) => r.recovered_15m))}</div></div></div><p className="mt-4 text-base font-semibold text-accent">SYNTHETIC DATA — uplift was programmed into the generator. Demonstrates the analysis pipeline only.</p></>, notes: 'Never present these as findings. Say: this is how I would analyse a real test, in Python and SQL.' },
  { kicker: 'Roadmap', title: 'Now · Next · Later', body: <div className="grid gap-4 md:grid-cols-3">{[['Now', 'Research · code inventory · MVP for funds & price range · A/B test'], ['Next', 'Unknown-reason flow · help hand-off · pre-submit warnings'], ['Later', 'Regional languages · more segments · AI agent-assist']].map(([a, b]) => <div key={a} className="rounded-xl border-2 border-ink p-4"><div className="font-display text-2xl font-bold">{a}</div><div className="mt-1 text-ink-2">{b}</div></div>)}</div>, notes: 'Explain RICE ordering and that confidence rises after research.' },
  { kicker: 'Feasibility & risks', title: 'One new piece: a reason mapper', body: <ul className="space-y-3 text-xl"><li>Server maps codes → category + values; app only renders</li><li>Unknown fallback for any unmapped code</li><li>Numbers from the same source as the risk check</li><li>Copy reviewed by compliance; translations by native speakers</li></ul>, notes: 'Show you know what to ask engineers, not that you know their system.' },
  { kicker: 'Recommendation', title: 'Validate first, then ship small', body: <ol className="list-decimal space-y-3 pl-6 text-xl"><li>Run 6–8 interviews + review mining to test the hypothesis</li><li>If supported: build MVP for insufficient funds & price range</li><li>A/B test with guardrails; expand to unknown-reason flow</li><li>If not supported: pivot to the strongest pain found in research</li></ol>, notes: 'Close with the conditional recommendation — it shows evidence-led thinking.' },
  { kicker: 'Thank you', title: 'Questions?', body: <p className="text-2xl text-ink-2">The full case study, prototype, dataset and code are in this web app.</p>, notes: 'Invite them to click through the prototype themselves.' },
];

export default function Presentation() {
  const [i, setI] = useState(0);
  const [notes, setNotes] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const go = useCallback((d: number) => setI((x) => Math.min(SLIDES.length - 1, Math.max(0, x + d))), []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [go]);
  const s = SLIDES[i];

  return (
    <div className="max-w-5xl">
      <PageHeader num="13" title="Recommendation & Presentation" tags={['illustrative', 'synthetic']} intro={<>A ready-to-present deck summarising the whole case study. Use <kbd className="rounded border border-ink px-1.5 font-mono text-sm">←</kbd> <kbd className="rounded border border-ink px-1.5 font-mono text-sm">→</kbd> to navigate, or go full screen.</>} />

      <div ref={ref} className="flex flex-col bg-paper">
        <div className="relative flex aspect-[16/10] min-h-[420px] flex-col overflow-hidden rounded-2xl border-2 border-ink bg-card p-8 shadow-[8px_8px_0_0_var(--color-ink)] md:p-12">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-accent-soft" />
          <div key={i} className="slide-enter relative flex flex-1 flex-col">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">{s.kicker}</div>
            <h2 className="mb-8 mt-2 font-display text-3xl font-extrabold leading-tight md:text-5xl">{s.title}</h2>
            <div className="flex-1">{s.body}</div>
          </div>
          <div className="relative mt-4 flex items-center justify-between text-xs text-muted">
            <span>Independent educational concept · not affiliated with Upstox</span>
            <span className="font-mono">{i + 1} / {SLIDES.length}</span>
          </div>
        </div>
        <div className="no-print mt-4 flex flex-wrap items-center gap-2">
          <button aria-label="Previous slide" onClick={() => go(-1)} disabled={i === 0} className="rounded-lg border-2 border-ink p-2 disabled:opacity-30"><ChevronLeft /></button>
          <button aria-label="Next slide" onClick={() => go(1)} disabled={i === SLIDES.length - 1} className="rounded-lg border-2 border-ink bg-ink p-2 text-paper disabled:opacity-30"><ChevronRight /></button>
          <div className="mx-2 flex flex-1 gap-1">
            {SLIDES.map((_, k) => <button key={k} aria-label={`Go to slide ${k + 1}`} onClick={() => setI(k)} className={`h-2 flex-1 rounded-full ${k === i ? 'bg-accent' : k < i ? 'bg-ink/60' : 'bg-line'}`} />)}
          </div>
          <button onClick={() => setNotes(!notes)} className={`flex items-center gap-1 rounded-lg border-2 border-ink px-3 py-2 text-sm font-semibold ${notes ? 'bg-hyp-soft' : ''}`}><StickyNote size={16} /> Notes</button>
          <button onClick={() => ref.current?.requestFullscreen?.()} className="flex items-center gap-1 rounded-lg border-2 border-ink px-3 py-2 text-sm font-semibold"><Maximize2 size={16} /> Full screen</button>
        </div>
        {notes && <div className="mt-3 rounded-xl border border-hyp bg-hyp-soft/60 p-4 text-sm"><strong>Speaker notes:</strong> {s.notes}</div>}
      </div>

      <div className="mt-14">
        <Section title="Professional recommendation" kicker="Executive summary">
          <div className="rounded-2xl border-2 border-ink bg-card p-6">
            <div className="mb-3 flex gap-2"><Tag kind="hypothesis" /></div>
            <p><strong>Recommendation:</strong> Treat rejected-order confusion as a <em>promising but unvalidated</em> customer-experience opportunity. Invest ~2 weeks in lightweight research. If the hypothesis is supported, ship a minimal recovery screen for insufficient-funds and price-range rejections behind an A/B test, measuring Informed Recovery Rate with support-contact and repeat-failure guardrails.</p>
            <p className="!mb-0"><strong>Why this order:</strong> research is cheap and raises confidence; the MVP covers the reasons where numbers are most likely available; the unknown-reason flow follows once the code inventory is understood.</p>
          </div>
        </Section>

        <Section title="How to talk about this project in an interview" kicker="Talking points">
          <ul>
            <li>“I picked one narrow, high-stress moment rather than redesigning the whole app.”</li>
            <li>“I separated hypotheses from findings and labelled all synthetic data.”</li>
            <li>“My primary metric counts an informed cancel as success, because the goal is customer confidence, not more trades.”</li>
            <li>“I built the prototype and analysis myself to practise, and I know exactly what I’d need to validate it.”</li>
          </ul>
        </Section>

        <Section title="Honest resume bullets" kicker="Copy-ready">
          <ul>
            <li>Built an independent PM case study on order-rejection recovery in retail investing apps: problem framing, research plan, PRD, prototype and experiment design.</li>
            <li>Designed and coded an interactive React prototype covering 3 rejection scenarios with safe next-step flows and simulated analytics events.</li>
            <li>Generated a 3,000-row synthetic A/B dataset and analysed it with pandas, statsmodels and SQL to demonstrate experiment readouts.</li>
          </ul>
          <Callout tone="warn" title="Don’t overclaim">Avoid phrases like “improved Upstox recovery by 12%”. Nothing here was shipped or measured on real customers.</Callout>
        </Section>

        <Section title="Limitations & what I learned" kicker="Reflection">
          <ul>
            <li><strong>Limitations:</strong> no customer interviews yet, no internal data, simplified market rules, competitor scorecard not yet filled, translations unreviewed.</li>
            <li><strong>Learned:</strong> problem framing before solutions, writing testable hypotheses, designing for safety in fintech, defining metrics with guardrails, and using Python/SQL for experiment analysis.</li>
            <li><strong>Next:</strong> complete the research checklist (module 02) and update every hypothesis label with evidence.</li>
          </ul>
        </Section>
      </div>
    </div>
  );
}
