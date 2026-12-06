import { useState } from 'react';
import { PageHeader, Section, Concept, Steps, Tag, Callout } from '../components/ui';

export const PERSONAS = [
  {
    id: 'priya', name: 'Priya S.', age: 22, city: 'Coimbatore', role: 'Final-year engineering student, first-time investor',
    exp: 'Started investing 4 months ago', freq: '2–3 orders a month', color: 'bg-fic-soft',
    quote: '“It said rejected and a code. I thought I did something wrong and closed the app.”',
    goals: ['Build a small long-term portfolio from internship stipend', 'Feel confident she’s doing it right'],
    pains: ['Doesn’t know terms like margin or circuit limit', 'Afraid of losing money by mistake', 'Searches YouTube when confused'],
    needs: 'Plain words, reassurance that no money moved, one clear next step.',
  },
  {
    id: 'rahul', name: 'Rahul M.', age: 31, city: 'Pune', role: 'IT professional, active trader',
    exp: '5 years of trading', freq: 'Several orders a week', color: 'bg-syn-soft',
    quote: '“I don’t need a lecture. Just tell me the allowed range so I can fix it in one tap.”',
    goals: ['Act fast during market hours', 'Avoid missing price moves'],
    pains: ['Time lost decoding vague codes', 'Worry about duplicate orders after unclear failures'],
    needs: 'Exact numbers, one-tap fixes, codes available in details, zero friction.',
  },
  {
    id: 'meena', name: 'Meena R.', age: 52, city: 'Madurai', role: 'School teacher, occasional long-term investor',
    exp: 'Invests a few times a year', freq: 'Rare orders', color: 'bg-hyp-soft',
    quote: '“When something fails, I call my son. I don’t want to press the wrong button.”',
    goals: ['Invest savings safely for retirement', 'Not depend on others for simple tasks'],
    pains: ['Prefers Tamil for important information', 'Small text and jargon are hard', 'Low trust after errors'],
    needs: 'Simple language (ideally her language), large buttons, easy path to human help.',
  },
];

export default function Personas() {
  const [active, setActive] = useState(PERSONAS[0].id);
  const p = PERSONAS.find((x) => x.id === active)!;
  return (
    <div>
      <PageHeader
        num="04"
        title="Personas"
        tags={['fictional', 'hypothesis']}
        intro={<>Three <strong>fictional</strong> customers who help the team design with real-feeling people in mind. They are <strong>proto-personas</strong> — based on assumptions — and must be updated after research.</>}
      />

      <Section title="What a persona is (and isn’t)" kicker="Concept">
        <Concept title="Proto-persona" example="‘Rahul, an active trader who wants one-tap fixes’ reminds the team not to bury the allowed price range under three taps.">
          A persona is a short profile of a typical customer type: goals, frustrations, behaviours. A <strong>proto-persona</strong> is a first draft made from assumptions <em>before</em> research. It’s useful for alignment but dangerous if treated as truth.
        </Concept>
        <Callout tone="warn" title="All personas are fictional">Names, ages, cities, quotes and behaviours are invented. Quotes are written to illustrate a hypothesis, not taken from any real person or review.</Callout>
      </Section>

      <Section title="Meet the personas" kicker="Interactive">
        <div className="mb-4 flex flex-wrap gap-2">
          {PERSONAS.map((x) => (
            <button key={x.id} onClick={() => setActive(x.id)} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold ${active === x.id ? 'border-ink bg-ink text-paper' : 'border-line bg-card'}`}>{x.name}</button>
          ))}
        </div>
        <div className="slide-enter grid gap-0 overflow-hidden rounded-2xl border-2 border-ink bg-card md:grid-cols-[260px_1fr]" key={p.id}>
          <div className={`${p.color} flex flex-col items-center justify-center p-6 text-center`}>
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-ink bg-card font-display text-4xl font-extrabold">{p.name[0]}</div>
            <div className="mt-3 font-display text-2xl font-bold">{p.name}</div>
            <div className="text-sm text-ink-2">{p.age} · {p.city}</div>
            <Tag kind="fictional" className="mt-3" />
          </div>
          <div className="p-6">
            <div className="font-semibold">{p.role}</div>
            <div className="mt-1 text-sm text-muted">{p.exp} · {p.freq}</div>
            <blockquote className="my-4 border-l-4 border-accent pl-4 font-display text-lg italic text-ink">{p.quote}</blockquote>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><div className="mb-1 font-mono text-[11px] uppercase tracking-widest text-safe">Goals</div><ul className="list-disc pl-5 text-sm text-ink-2">{p.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
              <div><div className="mb-1 font-mono text-[11px] uppercase tracking-widest text-accent">Frustrations (hypothesised)</div><ul className="list-disc pl-5 text-sm text-ink-2">{p.pains.map((g) => <li key={g}>{g}</li>)}</ul></div>
            </div>
            <div className="mt-4 rounded-lg bg-paper p-3 text-sm"><strong>A good rejection experience for {p.name.split(' ')[0]}:</strong> {p.needs}</div>
          </div>
        </div>
      </Section>

      <Section title="Design implications" kicker="From persona to requirement">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            ['Priya →', 'Reassurance line (“no money deducted”) and a learn link in every rejection.'],
            ['Rahul →', 'Numbers in the first sentence, one-tap fixes, technical code in details.'],
            ['Meena →', 'Regional-language copy, large touch targets, contextual help hand-off.'],
          ].map(([a, b]) => <div key={a} className="rounded-xl border border-line bg-card p-4"><div className="font-display text-lg font-bold">{a}</div><p className="!mb-0 mt-1 text-sm">{b}</p></div>)}
        </div>
        <Callout tone="info" title="Anti-persona">We are <strong>not</strong> designing for someone who wants the app to override risk rules or suggest leverage to bypass a funds rejection. The design should never encourage that.</Callout>
        <Steps items={[
          'Create 2–3 proto-personas from your assumptions, clearly labelled fictional.',
          'For each, write: goal, frustration, what a good experience looks like.',
          'After interviews, compare: which persona traits appeared in real participants? Edit or delete traits with no evidence.',
        ]} />
      </Section>
    </div>
  );
}
