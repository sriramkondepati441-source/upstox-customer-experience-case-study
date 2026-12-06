import { useEffect, useState } from 'react';
import { PageHeader, Section, Concept, Steps, Table, Callout, Tag } from '../components/ui';

const APPS = ['Upstox (baseline)', 'Zerodha Kite', 'Groww', 'Angel One', 'Dhan', 'Global ref: Robinhood'];
const CRITERIA = [
  { k: 'clarity', label: 'Reason clarity', q: 'Is the rejection reason in plain language?' },
  { k: 'numbers', label: 'Specific numbers', q: 'Does it show amounts / ranges involved?' },
  { k: 'action', label: 'Next-step guidance', q: 'Does it suggest what to do next?' },
  { k: 'status', label: 'Status certainty', q: 'Is it clear nothing was placed?' },
  { k: 'help', label: 'Help hand-off', q: 'Is there a link to help with context?' },
  { k: 'prevent', label: 'Prevention', q: 'Does the ticket warn before submitting?' },
];
const KEY = 'cs-competitor-scores';
type Scores = Record<string, Record<string, number>>;

export default function Competitors() {
  const [scores, setScores] = useState<Scores>(() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } });
  const [notes, setNotes] = useState<Record<string, string>>(() => { try { return JSON.parse(localStorage.getItem(KEY + '-n') || '{}'); } catch { return {}; } });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(scores)); localStorage.setItem(KEY + '-n', JSON.stringify(notes)); }, [scores, notes]);

  const set = (app: string, k: string, v: number) => setScores((s) => ({ ...s, [app]: { ...(s[app] || {}), [k]: v } }));
  const total = (app: string) => { const s = scores[app] || {}; const vals = CRITERIA.map((c) => s[c.k] || 0); return vals.some((v) => v > 0) ? vals.reduce((a, b) => a + b, 0) : null; };

  return (
    <div>
      <PageHeader
        num="03"
        title="Competitor Analysis"
        tags={['verify']}
        intro={<>How do other investing apps handle rejected orders? Instead of making up scores, this module gives you a <strong>structured, fair evaluation framework</strong> and a scorecard you fill in with your own documented observations.</>}
      />

      <Section title="Why competitor analysis?" kicker="Concept">
        <Concept title="Competitive analysis" example="If you notice that several apps show the required vs available amount on funds rejections, that’s a pattern users may come to expect — a ‘table-stakes’ feature.">
          Studying how others solve the same customer problem helps you find <strong>table stakes</strong> (things everyone does), <strong>gaps</strong> (things nobody does well) and <strong>ideas to adapt</strong>. It is not about copying; it is about learning the landscape.
        </Concept>
        <Callout tone="warn" title="Why there are no pre-filled scores">I have not systematically tested each app’s rejection flow, so publishing scores would present guesses as facts. Product behaviour also changes frequently. The scorecard below starts empty on purpose.</Callout>
      </Section>

      <Section title="How to collect evidence safely" kicker="Exact instructions">
        <Steps items={[
          'Do NOT place real orders designed to fail. Real orders involve real money and could execute.',
          'Start with each app’s public help centre: search “order rejected”, “rejection reasons”, “circuit limit”, “insufficient funds”. Note how reasons are explained.',
          'Look at public app-store reviews and community forums for screenshots or descriptions of rejection messages (paraphrase; no usernames).',
          'If you already use an app and naturally encounter a rejection, take a screenshot after hiding personal details.',
          'Record the date of every observation — apps change, and dated evidence is honest evidence.',
          'Score each criterion 1–5 below, and write the source of each observation in the notes field.',
        ]} />
      </Section>

      <Section title="Evaluation criteria" kicker="Rubric">
        <Table head={['Criterion', 'Question', '1 = poor', '5 = excellent']} rows={CRITERIA.map((c) => [<strong>{c.label}</strong>, c.q, 'Missing or code only', 'Clear, specific, actionable'])} />
      </Section>

      <Section title="Your scorecard" kicker="Interactive · saved in your browser">
        <div className="overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="bg-paper-2">
              <tr>
                <th className="px-3 py-2 text-left font-mono text-[11px] uppercase tracking-wider">App</th>
                {CRITERIA.map((c) => <th key={c.k} className="px-2 py-2 text-center font-mono text-[11px] uppercase tracking-wider">{c.label}</th>)}
                <th className="px-2 py-2 text-center font-mono text-[11px] uppercase tracking-wider">Total /30</th>
              </tr>
            </thead>
            <tbody>
              {APPS.map((a) => (
                <tr key={a} className="border-t border-line">
                  <td className="px-3 py-2 font-semibold">{a}</td>
                  {CRITERIA.map((c) => (
                    <td key={c.k} className="px-2 py-2 text-center">
                      <select aria-label={`${a} ${c.label}`} value={scores[a]?.[c.k] || 0} onChange={(e) => set(a, c.k, Number(e.target.value))} className="rounded-md border border-line bg-paper px-2 py-1">
                        <option value={0}>—</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </td>
                  ))}
                  <td className="px-2 py-2 text-center font-mono font-bold">{total(a) ?? <span className="text-xs font-normal text-muted">Not reviewed</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {APPS.map((a) => (
            <label key={a} className="block">
              <span className="text-xs font-semibold text-muted">Evidence notes — {a} (source + date)</span>
              <textarea value={notes[a] || ''} onChange={(e) => setNotes((n) => ({ ...n, [a]: e.target.value }))} rows={2} placeholder="e.g. Help centre article on rejections, viewed 06 Dec 2026…" className="mt-1 w-full rounded-lg border border-line bg-card p-2 text-sm" />
            </label>
          ))}
        </div>
        <button onClick={() => { setScores({}); setNotes({}); }} className="mt-3 text-sm font-semibold text-accent underline">Clear scorecard</button>
      </Section>

      <Section title="Patterns from general UX practice" kicker="Not app-specific">
        <p>Regardless of what you find, these are widely recommended error-handling patterns you can look for:</p>
        <Table head={['Pattern', 'Why it helps', 'Label']} rows={[
          ['Inline validation before submit', 'Catches errors (e.g. price outside range) before the customer presses buy.', <Tag kind="public" />],
          ['Human-readable error + code in details', 'Beginners get clarity; support and power users still get the code.', <Tag kind="public" />],
          ['Suggested fix with pre-filled value', 'Reduces effort and maths under stress.', <Tag kind="public" />],
          ['Contextual help link', 'Moves the customer to the right article without searching.', <Tag kind="public" />],
        ]} />
        <Steps title="Turn your scorecard into insight" items={[
          'For each criterion, note which app scored highest and copy the evidence.',
          'Mark criteria where every app scored ≤ 2 — those are market gaps (differentiation opportunities).',
          'Mark criteria where most apps scored ≥ 4 — those are table stakes.',
          'Write 3 sentences: “Table stakes are… The biggest gap is… Our concept addresses…”',
        ]} />
      </Section>
    </div>
  );
}
