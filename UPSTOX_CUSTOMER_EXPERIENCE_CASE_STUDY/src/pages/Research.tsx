import { useEffect, useState } from 'react';
import { PageHeader, Section, Concept, Steps, Table, Tag, Callout, Card } from '../components/ui';

const CHECK_KEY = 'cs-research-checklist';
const CHECKS = [
  'Write research goals and 3–5 key questions',
  'Prepare consent script and data-handling note',
  'Recruit 6–8 participants across experience levels',
  'Run a pilot interview with a friend and fix confusing questions',
  'Conduct interviews (30 min each) and take notes immediately after',
  'Collect & code 100+ public app reviews mentioning rejections',
  'Run the short survey (target 40–60 responses)',
  'Run unmoderated prototype test (5 users per variant)',
  'Affinity-map all notes and write top 5 insights',
  'Update assumption map: which hypotheses held up, which didn’t',
];

export default function Research() {
  const [done, setDone] = useState<boolean[]>(() => {
    try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '') as boolean[]; } catch { return CHECKS.map(() => false); }
  });
  useEffect(() => { localStorage.setItem(CHECK_KEY, JSON.stringify(done)); }, [done]);
  const pct = Math.round((done.filter(Boolean).length / CHECKS.length) * 100);

  return (
    <div>
      <PageHeader
        num="02"
        title="Customer Research Plan"
        tags={['hypothesis', 'verify']}
        intro={<>A plan to find out whether the hypothesis is true — using methods a student can actually run, ethically and cheaply. <strong>No research has been conducted yet</strong>; this is the plan and toolkit.</>}
      />

      <Section title="Research goals" kicker="What we want to learn">
        <Table
          head={['Research question', 'Hypothesis it tests', 'Method']}
          rows={[
            ['Can customers explain, in their own words, why an order was rejected?', 'A2', 'Interviews, prototype comprehension test'],
            ['What do customers do right after a rejection?', 'A3', 'Interviews (past behaviour), review mining'],
            ['Do newer investors struggle more?', 'A4', 'Survey with experience question'],
            ['Does the proposed screen help people choose a correct next step?', 'A5', 'Unmoderated prototype test'],
          ]}
        />
      </Section>

      <Section title="Methods (cheapest first)" kicker="Mixed methods">
        <Concept title="Qualitative vs quantitative" example="Qual: “I pressed buy three times because I thought the app froze.” Quant: “38% of survey respondents said they retried immediately.” (illustrative)">
          <strong>Qualitative</strong> research (interviews, observation) tells you <em>why</em> and <em>how</em>. <strong>Quantitative</strong> research (surveys, data) tells you <em>how many</em> and <em>how often</em>. Use qual to discover, quant to size.
        </Concept>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['1. Desk research', 'Read broker help centres and exchange FAQs to learn real rejection reasons. Output: list of reason categories.', '1 day'],
            ['2. Public review mining', 'Collect public app-store reviews / community posts that mention “rejected”. Code each by reason & emotion. Never collect personal data.', '2 days'],
            ['3. Interviews', '6–8 people who trade or invest (friends, family, college investing clubs). Ask about past experiences, not hypotheticals.', '1 week'],
            ['4. Survey', '8 questions, Google Form, shared in student/investor communities with consent.', '1 week'],
            ['5. Prototype test', 'Show the module 07 prototype; give tasks; measure if users pick a correct next step.', '3 days'],
          ].map(([t, d, time]) => (
            <Card key={t}><div className="flex justify-between"><span className="font-semibold">{t}</span><span className="font-mono text-xs text-muted">{time}</span></div><p className="!mb-0 mt-2 text-sm">{d}</p></Card>
          ))}
        </div>
      </Section>

      <Section title="Recruiting criteria" kicker="Who to talk to">
        <Table
          head={['Segment', 'Criteria', 'Target count']}
          rows={[
            ['New investors', 'Started investing in last 12 months', '3'],
            ['Active traders', 'Place orders weekly or more', '2–3'],
            ['Occasional long-term investors', 'A few orders per year, may be less app-savvy', '2'],
          ]}
        />
        <Callout tone="info" title="Screener question (example)">“In the last 6 months, has any order you placed in a trading app been rejected or not gone through?” Only people who answer “yes” or “not sure” move forward. Use of any specific broker is not required.</Callout>
      </Section>

      <Section title="Interview guide (30 minutes)" kicker="Copy and use">
        <Concept title="Ask about the past, not the future" example={<>Bad: “Would you use a feature that explains rejections?” (Everyone says yes.) Good: “Tell me about the last time an order didn’t go through. What did you do next?”</>}>
          People are bad at predicting their own behaviour but good at describing what they actually did. Avoid leading questions that hint at the answer you want.
        </Concept>
        <ol className="list-decimal space-y-2 pl-6 text-[15px] text-ink-2">
          <li><strong>Warm-up (3 min):</strong> How did you start investing? How often do you place orders?</li>
          <li><strong>Story (10 min):</strong> Tell me about the last time an order was rejected or didn’t go through. Where were you? What were you trying to do?</li>
          <li><strong>Understanding (5 min):</strong> What did the message say, as best you remember? What did you think it meant?</li>
          <li><strong>Action (5 min):</strong> What did you do next? Did you retry, search online, ask someone, contact support, or give up? How long did it take?</li>
          <li><strong>Feelings (3 min):</strong> How did you feel at that moment? Did it change how you feel about the app?</li>
          <li><strong>Prototype reaction (3 min, optional):</strong> Show module 07 screen. “Tell me what this screen is saying.” (Don’t explain it.)</li>
          <li><strong>Close (1 min):</strong> Anything else? Thank them.</li>
        </ol>
      </Section>

      <Section title="Survey questions" kicker="8 questions, 3 minutes">
        <Table compact head={['#', 'Question', 'Type']} rows={[
          ['1', 'How long have you been investing/trading?', 'Single choice'],
          ['2', 'How often do you place orders?', 'Single choice'],
          ['3', 'In the last 6 months, has an order of yours been rejected?', 'Yes / No / Not sure'],
          ['4', 'Did you understand why it was rejected?', '1–5 scale'],
          ['5', 'What did you do next? (select all)', 'Multi-choice: retried, changed order, added funds, searched online, contacted support, gave up'],
          ['6', 'How confident were you about what to do next?', '1–5 scale'],
          ['7', 'Did you worry the order might have gone through twice?', 'Yes / No'],
          ['8', 'What would have helped most? (optional)', 'Open text'],
        ]} />
      </Section>

      <Section title="Ethics & data handling" kicker="Non-negotiable">
        <ul>
          <li>Get verbal or written consent; explain this is a student project not connected to any broker.</li>
          <li>Never ask for account IDs, balances, PAN, screenshots containing personal data, or passwords.</li>
          <li>Store notes anonymously (P1, P2…). Delete raw recordings after synthesis.</li>
          <li>Do not give investment advice during interviews.</li>
          <li>When quoting public reviews, paraphrase and don’t include usernames.</li>
        </ul>
      </Section>

      <Section title="Synthesis: from notes to insights" kicker="Affinity mapping">
        <Concept title="Affinity mapping" example="Sticky notes ‘thought app froze’, ‘pressed again’, ‘worried about double buy’ cluster into the theme ‘Uncertainty about order status’.">
          Write each observation on a sticky note (or a Miro/FigJam card), then group similar notes into themes. Name each theme as a customer need. Count how many participants contributed to each theme.
        </Concept>
        <Steps items={[
          'After each interview, write 10–20 short observation notes within 1 hour, one fact per note.',
          'Put all notes on a FigJam board. Colour by participant.',
          'Silently group notes that feel similar. Rename groups as “I …” statements, e.g. “I need to know whether my money moved”.',
          'For each theme, count participants (e.g. 5 of 8). Write an insight: observation + why it matters.',
          'Update the assumption map: mark each hypothesis Supported / Not supported / Unclear. This is the only point at which something becomes a finding.',
        ]} />
      </Section>

      <Section title="Research execution checklist" kicker="Interactive · saved in your browser">
        <div className="mb-3 flex items-center gap-3">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-paper-2"><div className="h-full bg-safe transition-all" style={{ width: `${pct}%` }} /></div>
          <span className="font-mono text-sm font-semibold">{pct}%</span>
        </div>
        <div className="space-y-2">
          {CHECKS.map((c, i) => (
            <label key={c} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-card p-3 hover:border-ink">
              <input type="checkbox" className="h-4 w-4 accent-[var(--color-safe)]" checked={!!done[i]} onChange={() => setDone((d) => { const n = [...d]; n[i] = !n[i]; return n; })} />
              <span className={`text-sm ${done[i] ? 'text-muted line-through' : 'text-ink'}`}>{c}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm"><Tag kind="verify" /> Current status: research not yet conducted. Results will replace hypotheses only after this checklist is complete.</p>
      </Section>
    </div>
  );
}
