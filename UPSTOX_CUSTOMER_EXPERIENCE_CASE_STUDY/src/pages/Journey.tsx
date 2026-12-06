import { useState } from 'react';
import { PageHeader, Section, Concept, Steps, Tag } from '../components/ui';

const STAGES = [
  { name: 'Decide', doing: 'Chooses a stock and amount', thinking: '“I’ll buy 20 shares today.”', pain: 'Unaware of available funds vs total balance', opp: 'Show available funds clearly on ticket', now: 3, next: 3 },
  { name: 'Enter order', doing: 'Types quantity and price', thinking: '“A bit higher price so it surely fills.”', pain: 'No hint of allowed price range', opp: 'Inline range hint + pre-submit warning', now: 3, next: 4 },
  { name: 'Submit', doing: 'Taps Buy', thinking: '“Done!”', pain: '—', opp: '—', now: 4, next: 4 },
  { name: 'Rejection', doing: 'Sees error message', thinking: '“What? Why?”', pain: 'Technical code, no explanation', opp: 'Plain-language reason + reassurance', now: 1, next: 2 },
  { name: 'Understand', doing: 'Re-reads, searches, asks', thinking: '“Did my money go?”', pain: 'Leaves app to search; uncertainty', opp: 'Numbers + expandable details in place', now: 1, next: 4 },
  { name: 'Decide next step', doing: 'Retries, edits, or gives up', thinking: '“Should I press again?”', pain: 'Risk of duplicate or repeated failed attempts', opp: 'Safe one-tap fixes; order-book check', now: 2, next: 4 },
  { name: 'Recover / exit', doing: 'Places corrected order or cancels', thinking: '“Finally.” / “Forget it.”', pain: 'Support contact; lost intent', opp: 'Help hand-off with reference ID', now: 2, next: 5 },
  { name: 'Reflect', doing: 'Forms opinion of app', thinking: '“This app is confusing” vs “It helped me”', pain: 'Trust drop', opp: 'Learn link to prevent future errors', now: 2, next: 4 },
];

export default function Journey() {
  const [sel, setSel] = useState(3);
  const [show, setShow] = useState<'both' | 'now' | 'next'>('both');
  const W = 800, H = 200, pad = 40;
  const x = (i: number) => pad + (i * (W - pad * 2)) / (STAGES.length - 1);
  const y = (v: number) => H - 20 - ((v - 1) / 4) * (H - 50);
  const path = (k: 'now' | 'next') => STAGES.map((s, i) => `${i ? 'L' : 'M'}${x(i)},${y(s[k])}`).join(' ');
  const s = STAGES[sel];

  return (
    <div>
      <PageHeader
        num="05"
        title="Customer Journey Map"
        tags={['hypothesis', 'illustrative']}
        intro={<>A step-by-step picture of what a customer does, thinks and feels from deciding to buy, through the rejection, to recovery. Emotion scores are <strong>illustrative hypotheses</strong>, not measured data.</>}
      />

      <Section title="What is a journey map?" kicker="Concept">
        <Concept title="Journey map" example="For Priya, the lowest point isn’t the rejection itself — it’s the minute after, when she wonders if money was deducted.">
          A journey map lays out the stages of an experience in order. For each stage you note what the customer is <strong>doing</strong>, <strong>thinking</strong> and <strong>feeling</strong>, plus <strong>pain points</strong> and <strong>opportunities</strong>. It shows where the experience breaks — the “valleys”.
        </Concept>
      </Section>

      <Section title="Emotion curve: current vs proposed" kicker="Interactive · click a stage">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {(['both', 'now', 'next'] as const).map((k) => (
            <button key={k} onClick={() => setShow(k)} className={`rounded-full border px-3 py-1 text-sm font-semibold ${show === k ? 'border-ink bg-ink text-paper' : 'border-line bg-card'}`}>
              {k === 'both' ? 'Both' : k === 'now' ? 'Current (hypothesised)' : 'Proposed (target)'}
            </button>
          ))}
          <Tag kind="illustrative" />
        </div>
        <div className="overflow-x-auto rounded-xl border border-line bg-card p-3">
          <svg viewBox={`0 0 ${W} ${H + 30}`} className="min-w-[640px]" role="img" aria-label="Emotion curve chart across journey stages">
            {[1, 2, 3, 4, 5].map((v) => <line key={v} x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} stroke="#d9d0bd" strokeDasharray="3 4" />)}
            <text x={6} y={y(5) + 4} fontSize="11" fill="#6b7285">🙂</text>
            <text x={6} y={y(1) + 4} fontSize="11" fill="#6b7285">😟</text>
            {show !== 'next' && <path d={path('now')} fill="none" stroke="#e0502b" strokeWidth="3" />}
            {show !== 'now' && <path d={path('next')} fill="none" stroke="#1f7a6b" strokeWidth="3" strokeDasharray="7 5" />}
            {STAGES.map((st, i) => (
              <g key={st.name} onClick={() => setSel(i)} className="cursor-pointer">
                <rect x={x(i) - 40} y={0} width={80} height={H + 30} fill={sel === i ? 'rgba(19,35,61,0.06)' : 'transparent'} />
                {show !== 'next' && <circle cx={x(i)} cy={y(st.now)} r={6} fill="#e0502b" />}
                {show !== 'now' && <circle cx={x(i)} cy={y(st.next)} r={6} fill="#1f7a6b" />}
                <text x={x(i)} y={H + 22} textAnchor="middle" fontSize="11" fontWeight={sel === i ? 700 : 500} fill="#13233d">{st.name}</text>
              </g>
            ))}
          </svg>
        </div>
        <div key={sel} className="slide-enter mt-4 grid gap-3 md:grid-cols-4">
          {[
            ['Doing', s.doing, 'border-line'],
            ['Thinking', s.thinking, 'border-line'],
            ['Pain point (hypothesis)', s.pain, 'border-accent'],
            ['Opportunity', s.opp, 'border-safe'],
          ].map(([t, v, b]) => (
            <div key={t} className={`rounded-xl border-2 ${b} bg-card p-4`}>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">{s.name} · {t}</div>
              <div className="mt-1 text-sm text-ink">{v}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Full journey table" kicker="Reference">
        <div className="overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-paper-2"><tr><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">Row</th>{STAGES.map((st) => <th key={st.name} className="px-3 py-2 text-left font-mono text-[11px] uppercase">{st.name}</th>)}</tr></thead>
            <tbody>
              {(['doing', 'thinking', 'pain', 'opp'] as const).map((k) => (
                <tr key={k} className="border-t border-line align-top">
                  <td className="px-3 py-2 font-semibold capitalize">{k === 'opp' ? 'Opportunity' : k}</td>
                  {STAGES.map((st) => <td key={st.name} className="px-3 py-2 text-ink-2">{st[k]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Steps items={[
          'Pick one persona. Write 6–8 stages from trigger to aftermath.',
          'Fill doing / thinking / feeling for each stage using interview notes (or label as hypothesis if no research yet).',
          'Plot a feeling score from 1–5 and find the lowest point (the “valley”).',
          'Write one opportunity per valley. These feed into the PRD requirements.',
        ]} />
      </Section>
    </div>
  );
}
