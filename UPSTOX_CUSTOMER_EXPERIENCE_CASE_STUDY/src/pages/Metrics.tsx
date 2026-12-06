import { useState } from 'react';
import { PageHeader, Section, Concept, Steps, Table, Callout, Tag } from '../components/ui';

const Z: Record<string, number> = { '0.10': 1.645, '0.05': 1.96, '0.01': 2.576 };
const ZB: Record<string, number> = { '0.8': 0.842, '0.9': 1.282 };

export default function Metrics() {
  const [base, setBase] = useState(40);
  const [mde, setMde] = useState(3);
  const [alpha, setAlpha] = useState('0.05');
  const [power, setPower] = useState('0.8');
  const [daily, setDaily] = useState(2000);

  const p1 = base / 100, p2 = Math.min(0.999, p1 + mde / 100);
  const pbar = (p1 + p2) / 2;
  const n = Math.ceil(Math.pow(Z[alpha] * Math.sqrt(2 * pbar * (1 - pbar)) + ZB[power] * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2) / Math.pow(p2 - p1, 2));
  const days = Math.ceil((n * 2) / Math.max(1, daily));

  return (
    <div>
      <PageHeader
        num="09"
        title="Metrics & Experimentation"
        tags={['illustrative', 'hypothesis']}
        intro={<>How do we know if the recovery screen actually helps? This module defines success, protects against harm with guardrails, and designs an A/B test — including a working sample-size calculator.</>}
      />

      <Section title="Choosing the right success metric" kicker="Concept">
        <Concept title="Primary, secondary and guardrail metrics" example="Primary: % of rejections followed by an accepted order within 15 min. Guardrail: support contacts per 1,000 rejections must not go up.">
          The <strong>primary metric</strong> is the one number that decides success. <strong>Secondary metrics</strong> explain why it moved. <strong>Guardrail metrics</strong> make sure we didn’t cause harm elsewhere. A feature that lifts the primary metric but breaks a guardrail is not a win.
        </Concept>
        <Callout tone="warn" title="An important ethical choice">We deliberately do <strong>not</strong> use “more orders placed” as a goal. A customer who understands the rejection and decides <em>not</em> to trade has also had a good experience. That’s why “informed cancel” counts as a positive outcome.</Callout>
      </Section>

      <Section title="Metric tree" kicker="Definitions">
        <div className="mb-4 rounded-xl bg-ink p-5 text-paper">
          <div className="font-mono text-[11px] uppercase tracking-widest text-hyp-soft">Primary metric</div>
          <div className="mt-1 font-display text-2xl font-bold">Informed Recovery Rate</div>
          <div className="mt-1 text-sm text-paper/80">= (rejections followed within 15 min by an accepted corrected order OR an explicit informed cancel) ÷ all in-scope rejections</div>
        </div>
        <Table head={['Type', 'Metric', 'Definition', 'Direction']} rows={[
          ['Secondary', 'Recovery rate (15 min)', 'Rejections followed by an accepted order within 15 min', '↑'],
          ['Secondary', 'Time to recover', 'Median seconds from rejection to accepted order', '↓'],
          ['Secondary', 'Next-step engagement', '% of rejection views with a next_step_clicked', '↑'],
          ['Secondary', 'Comprehension score', 'In-app 1-question survey: “Was it clear why your order wasn’t placed?”', '↑'],
          ['Guardrail', 'Support contacts', 'Rejection-related support contacts per 1,000 rejections (24h)', 'must not ↑'],
          ['Guardrail', 'Rapid repeat failures', 'Identical resubmissions within 60s that fail again', 'must not ↑'],
          ['Guardrail', 'Risk-product switch', '% of post-rejection orders switched to leveraged products', 'must not ↑'],
          ['Guardrail', 'Screen latency', 'p95 time to render recovery screen', '< 300 ms'],
        ]} />
        <Concept title="HEART framework (Google)" example="Happiness = comprehension score; Engagement = next-step clicks; Adoption = % seeing new screen; Retention = customers still active 30 days after a rejection; Task success = recovery rate.">
          HEART is a checklist for user-experience metrics: Happiness, Engagement, Adoption, Retention, Task success. You don’t need all five — pick the ones that match your goal.
        </Concept>
      </Section>

      <Section title="Experiment design" kicker="A/B test plan">
        <Concept title="A/B test" example="Half of customers who get a rejection see the old message (A, control); the other half see the new screen (B, treatment). Compare outcomes.">
          An A/B test randomly splits users into groups that see different versions. Because the split is random, any big difference in outcomes is likely caused by the change, not by chance or by who the users are.
        </Concept>
        <Table head={['Element', 'Plan']} rows={[
          ['Hypothesis', <><Tag kind="hypothesis" /> The recovery screen will increase Informed Recovery Rate by ≥ 3 percentage points without increasing support contacts.</>],
          ['Randomisation unit', 'User (not session) — so a customer always sees the same version'],
          ['Eligible population', 'Customers who receive an in-scope equity rejection'],
          ['Split', '50/50 after an initial 5% safety ramp'],
          ['Duration', 'At least 2 full weeks (captures weekday patterns and expiry days); use calculator below'],
          ['Decision rule', 'Ship if primary improves with 95% confidence AND no guardrail is significantly worse'],
          ['Pre-registration', 'Write metrics and decision rules BEFORE starting, so we can’t cherry-pick'],
        ]} />
      </Section>

      <Section title="Sample-size calculator" kicker="Interactive">
        <p>How many users do we need per group to reliably detect the improvement? Adjust the inputs (all illustrative assumptions):</p>
        <div className="grid gap-5 rounded-2xl border-2 border-ink bg-card p-5 md:grid-cols-2">
          <div className="space-y-4">
            <Slider label="Baseline rate (control)" value={base} set={setBase} min={5} max={90} suffix="%" />
            <Slider label="Minimum detectable effect (absolute)" value={mde} set={setMde} min={1} max={15} suffix=" pp" />
            <Slider label="Eligible rejections per day" value={daily} set={setDaily} min={100} max={20000} step={100} suffix="" />
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm font-semibold">Significance (α)
                <select value={alpha} onChange={(e) => setAlpha(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-paper p-2">{Object.keys(Z).map((k) => <option key={k}>{k}</option>)}</select>
              </label>
              <label className="text-sm font-semibold">Power (1−β)
                <select value={power} onChange={(e) => setPower(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-paper p-2">{Object.keys(ZB).map((k) => <option key={k}>{k}</option>)}</select>
              </label>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-xl bg-paper p-5">
            <div className="text-sm text-muted">Users needed per group</div>
            <div className="font-display text-5xl font-extrabold">{n.toLocaleString('en-IN')}</div>
            <div className="mt-3 text-sm text-muted">Total: {(n * 2).toLocaleString('en-IN')} · Estimated duration</div>
            <div className="font-display text-3xl font-bold text-safe">{days} day{days > 1 ? 's' : ''}</div>
            <div className="mt-2 text-xs text-muted">Run at least 14 days regardless, to cover weekly cycles.</div>
            <Tag kind="illustrative" className="mt-3 self-start" />
          </div>
        </div>
        <Concept title="What these words mean">
          <strong>Baseline</strong>: today’s rate. <strong>MDE</strong>: the smallest improvement worth detecting. <strong>α (significance)</strong>: chance of a false alarm (we accept 5%). <strong>Power</strong>: chance of catching a real effect (we want 80%). Smaller effects need far more users — try moving the MDE slider to 1 pp.
        </Concept>
      </Section>

      <Section title="Common experiment pitfalls" kicker="Avoid these">
        <ul>
          <li><strong>Peeking:</strong> stopping as soon as results look good inflates false positives. Decide duration in advance.</li>
          <li><strong>Novelty effect:</strong> a new screen gets attention at first. Check if the effect holds in week 2.</li>
          <li><strong>Simpson’s paradox:</strong> overall result can hide opposite effects in segments. Break down by tenure and reason.</li>
          <li><strong>Sample ratio mismatch:</strong> if the split isn’t ~50/50, something is broken in assignment.</li>
        </ul>
        <Steps items={[
          'Write the hypothesis in the format: “We believe [change] will cause [metric] to [move] for [users] because [reason].”',
          'Pick one primary metric and 2–4 guardrails. Write exact definitions (numerator, denominator, time window).',
          'Use the calculator to estimate duration; round up to whole weeks.',
          'Document the decision rule before launch. Share it with your mentor.',
        ]} />
      </Section>
    </div>
  );
}

function Slider({ label, value, set, min, max, step = 1, suffix }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step?: number; suffix: string }) {
  return (
    <label className="block text-sm font-semibold">
      <span className="flex justify-between"><span>{label}</span><span className="font-mono">{value.toLocaleString('en-IN')}{suffix}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[var(--color-accent)]" />
    </label>
  );
}
