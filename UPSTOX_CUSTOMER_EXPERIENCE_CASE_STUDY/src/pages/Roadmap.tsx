import { useState } from 'react';
import { PageHeader, Section, Concept, Steps, Tag, Callout } from '../components/ui';

type Item = { name: string; reach: number; impact: number; confidence: number; effort: number };
const START: Item[] = [
  { name: 'Plain-language reason + reassurance (all codes)', reach: 9, impact: 2, confidence: 80, effort: 3 },
  { name: 'Funds: required vs available + max qty fix', reach: 7, impact: 3, confidence: 70, effort: 3 },
  { name: 'Price range display + one-tap price fix', reach: 4, impact: 2, confidence: 70, effort: 2 },
  { name: 'Unknown: order-book check before retry', reach: 2, impact: 3, confidence: 60, effort: 2 },
  { name: 'Pre-submit inline price-range warning', reach: 4, impact: 2, confidence: 50, effort: 4 },
  { name: 'Help hand-off with reference ID', reach: 3, impact: 1, confidence: 60, effort: 3 },
  { name: 'Regional-language rejection copy', reach: 3, impact: 2, confidence: 40, effort: 5 },
  { name: 'AI support-agent assist for rejections', reach: 2, impact: 1, confidence: 30, effort: 8 },
];

export default function Roadmap() {
  const [items, setItems] = useState(START);
  const score = (i: Item) => (i.reach * i.impact * (i.confidence / 100)) / i.effort;
  const sorted = [...items].map((it, idx) => ({ ...it, idx, s: score(it) })).sort((a, b) => b.s - a.s);
  const upd = (idx: number, k: keyof Item, v: number) => setItems((arr) => arr.map((it, i) => (i === idx ? { ...it, [k]: v } : it)));

  return (
    <div>
      <PageHeader
        num="10"
        title="Prioritisation & Roadmap"
        tags={['illustrative']}
        intro={<>We can’t build everything at once. This module scores ideas with <strong>RICE</strong> (interactive), then turns the ranking into a Now / Next / Later roadmap. Scores are my <strong>illustrative estimates</strong>.</>}
      />

      <Section title="RICE in simple words" kicker="Concept">
        <Concept title="RICE score = (Reach × Impact × Confidence) ÷ Effort" example="An idea that reaches many customers, helps a lot, and is cheap to build floats to the top. A flashy AI idea with low confidence and high effort sinks — for now.">
          <strong>Reach</strong>: how many customers it affects (here 1–10 relative scale). <strong>Impact</strong>: how much it helps each one (0.5 minimal – 3 massive). <strong>Confidence</strong>: how sure we are (%) — low when based only on hypotheses. <strong>Effort</strong>: person-weeks of work. Divide value by cost.
        </Concept>
      </Section>

      <Section title="RICE scorer" kicker="Interactive · edit any number">
        <div className="overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-paper-2"><tr>{['Rank', 'Initiative', 'Reach', 'Impact', 'Conf %', 'Effort', 'RICE'].map((h) => <th key={h} className="px-3 py-2 text-left font-mono text-[11px] uppercase tracking-wider">{h}</th>)}</tr></thead>
            <tbody>
              {sorted.map((it, rank) => (
                <tr key={it.name} className="border-t border-line">
                  <td className="px-3 py-2 font-mono font-bold text-accent">{rank + 1}</td>
                  <td className="px-3 py-2 font-medium">{it.name}</td>
                  {(['reach', 'impact', 'confidence', 'effort'] as const).map((k) => (
                    <td key={k} className="px-2 py-2">
                      <input aria-label={`${it.name} ${k}`} type="number" value={it[k]} step={k === 'impact' ? 0.5 : 1} min={k === 'effort' ? 1 : 0}
                        onChange={(e) => upd(it.idx, k, Math.max(k === 'effort' ? 1 : 0, Number(e.target.value)))} className="w-16 rounded border border-line bg-paper px-2 py-1 font-mono" />
                    </td>
                  ))}
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2"><div className="h-2 rounded bg-safe" style={{ width: `${Math.min(100, it.s * 25)}px` }} /><span className="font-mono font-bold">{it.s.toFixed(2)}</span></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 flex items-center gap-3"><Tag kind="illustrative" /><button onClick={() => setItems(START)} className="text-sm font-semibold underline">Reset scores</button></div>
        <Callout tone="info" title="Prioritisation is a conversation, not a formula">RICE gives a starting order. Then adjust for dependencies (e.g. the code-mapping service must exist before any screen), compliance needs, and strategy. Raise confidence by doing research — which is why research is step one.</Callout>
      </Section>

      <Section title="Roadmap: Now / Next / Later" kicker="Outcome-based">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: 'Now', sub: 'Weeks 0–6 · Validate & MVP', c: 'border-accent', items: ['Research: interviews, reviews, survey', 'Rejection code inventory with engineering', 'MVP: plain-language reason + reassurance', 'Funds & price-range details with one-tap fix', 'Analytics events + dashboard', 'A/B test at 5% → 50%'] },
            { t: 'Next', sub: 'Weeks 7–14 · Safety & prevention', c: 'border-hyp', items: ['Unknown-reason flow with order-book check', 'Help hand-off with reference ID', 'Pre-submit inline range & funds warnings', 'Comprehension micro-survey'] },
            { t: 'Later', sub: 'Quarter 2+ · Scale', c: 'border-safe', items: ['Regional languages (Hindi, Tamil, …)', 'F&O and other segments', 'AI agent-assist and unknown-code clustering', 'Personalised learn content'] },
          ].map((col) => (
            <div key={col.t} className={`rounded-2xl border-t-8 ${col.c} border-x border-b border-x-line border-b-line bg-card p-5`}>
              <div className="font-display text-2xl font-bold">{col.t}</div>
              <div className="mb-3 text-xs text-muted">{col.sub}</div>
              <ul className="space-y-2">{col.items.map((i) => <li key={i} className="rounded-lg bg-paper p-2.5 text-sm">{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <Steps items={[
          'List 6–10 ideas from your journey-map opportunities.',
          'Score each with RICE. Write one sentence justifying each score.',
          'Group into Now / Next / Later, respecting dependencies.',
          'For each column, write the outcome you expect, not just features (e.g. “Now: prove plain-language reasons raise recovery”).',
        ]} />
      </Section>
    </div>
  );
}
