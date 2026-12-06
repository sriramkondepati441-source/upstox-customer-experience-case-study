import { ArrowRight } from 'lucide-react';
import { PageHeader, Section, Concept, Steps, Table, Code, Tag, Callout } from '../components/ui';

const FLOW = [
  ['App', 'Customer submits order'],
  ['Order API', 'Validates request'],
  ['Risk / RMS', 'Funds, limits, price checks'],
  ['Exchange', 'Accepts or rejects'],
  ['Reason mapper', 'Code → category + values'],
  ['App', 'Recovery screen'],
];

export default function Feasibility() {
  return (
    <div>
      <PageHeader
        num="11"
        title="Technical Feasibility"
        tags={['hypothesis', 'verify']}
        intro={<>Can this realistically be built? As a PM you don’t write the production code, but you must understand the moving parts well enough to ask good questions. This architecture is a <strong>generic, assumed model</strong> — not Upstox’s actual system.</>}
      />

      <Section title="How an order flows (simplified)" kicker="Generic architecture">
        <Concept title="Order lifecycle" example="Your buy order first hits the broker’s risk system. If you lack funds, it’s rejected there and never reaches the exchange. If the price is outside the band, the broker or the exchange may reject it.">
          An order passes through several systems. Each can reject it and each may return a different kind of code. Our feature adds one new piece — a <strong>reason mapper</strong> — that translates all those codes into one customer-friendly format.
        </Concept>
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-card p-4">
          {FLOW.map(([t, d], i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`rounded-lg border-2 px-3 py-2 ${t === 'Reason mapper' ? 'border-safe bg-safe-soft' : 'border-ink bg-paper'}`}>
                <div className="text-sm font-bold">{t}</div><div className="text-[11px] text-muted">{d}</div>
              </div>
              {i < FLOW.length - 1 && <ArrowRight size={16} className="text-muted" />}
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm"><Tag kind="illustrative" /> Green = new component proposed by this study.</p>
      </Section>

      <Section title="The reason-mapping contract" kicker="What engineering would build">
        <p>The server returns a structured payload; the app only renders it. This keeps numbers accurate (same source as the risk check) and lets content change without an app release.</p>
        <Code lang="json · illustrative API response" code={`{
  "order_status": "REJECTED",
  "placed": false,
  "reference_id": "DEMO-7K2Q",
  "reason": {
    "category": "INSUFFICIENT_FUNDS",      // INSUFFICIENT_FUNDS | PRICE_OUT_OF_RANGE | UNKNOWN | ...
    "raw_code": "ERR_RMS_104",             // shown only in 'details'
    "values": {
      "required": 10200.00,
      "available": 6250.00,
      "max_affordable_qty": 12
    }
  },
  "content_key": "reject.funds.v2",        // copy lives in a content system, localisable
  "actions": ["REDUCE_QTY", "ADD_FUNDS", "LEARN", "CANCEL"]
}`} />
        <Code lang="python · toy mapper (for learning)" code={`MAPPING = {
    "ERR_RMS_104": "INSUFFICIENT_FUNDS",
    "PRC_LMT_EXCD": "PRICE_OUT_OF_RANGE",
}

def map_rejection(raw_code: str, ctx: dict) -> dict:
    category = MAPPING.get(raw_code, "UNKNOWN")   # safe fallback, never crash
    values = {}
    if category == "INSUFFICIENT_FUNDS":
        values = {
            "required": ctx["qty"] * ctx["price"],
            "available": ctx["available"],
            "max_affordable_qty": int(ctx["available"] // ctx["price"]),
        }
    elif category == "PRICE_OUT_OF_RANGE":
        values = {"lower": ctx["lower"], "upper": ctx["upper"], "entered": ctx["price"]}
    return {"category": category, "raw_code": raw_code, "values": values}

print(map_rejection("ERR_RMS_104", {"qty": 20, "price": 510, "available": 6250}))
print(map_rejection("9X-UNMAPPED", {}))   # -> UNKNOWN`} />
      </Section>

      <Section title="Effort estimate" kicker="T-shirt sizing (illustrative)">
        <Table head={['Workstream', 'Owner', 'Size', 'Notes']} rows={[
          ['Rejection code inventory', 'Backend + PM', 'S', 'Needs logs; list codes by volume'],
          ['Reason mapper service', 'Backend', 'M', 'Pure function + config; heavily unit-tested'],
          ['Expose values (required, available, band)', 'Backend / RMS', 'M–L', 'Depends on what risk system already returns'],
          ['Recovery screen UI (Android, iOS, web)', 'Frontend', 'M', 'Reusable component across 3 platforms'],
          ['Content & compliance review', 'Content + Compliance', 'S–M', 'Copy for each category'],
          ['Analytics & experiment flag', 'Data + Frontend', 'S', 'Events from PRD section 9'],
        ]} />
        <p><Tag kind="verify" /> Real sizes depend entirely on the existing system, which I have no visibility into.</p>
      </Section>

      <Section title="Risks & mitigations" kicker="Think like an engineer">
        <Table head={['Risk', 'Impact', 'Mitigation']} rows={[
          ['Codes change without notice from upstream systems', 'Screens show wrong reason', 'Unknown fallback + alert when unmapped share spikes'],
          ['Values unavailable for some rejections', 'Can’t show numbers', 'Category-only copy variant'],
          ['Latency added to rejection path', 'Slower feedback', 'Mapping is in-memory; target < 20 ms'],
          ['Stale funds value', 'Misleading fix suggestion', 'Use value from same risk check; label “at time of order”'],
          ['Copy errors in translations', 'Misunderstanding', 'Native review + compliance sign-off'],
        ]} />
      </Section>

      <Section title="Questions to ask engineering" kicker="Show curiosity">
        <Callout tone="safe" title="Good PM questions">
          <ul className="list-disc pl-5">
            <li>How many distinct rejection codes do we receive, and what share do the top 10 cover?</li>
            <li>Does the risk system already return required and available amounts with the rejection?</li>
            <li>Where do price band values come from, and how often do they update?</li>
            <li>Can copy be served from config so we can iterate without app releases?</li>
            <li>What happens today when a code is unrecognised?</li>
          </ul>
        </Callout>
        <Steps items={[
          'Draw the order flow as boxes and arrows on paper before any meeting.',
          'Mark where your feature adds or changes something.',
          'Write 5 questions you can’t answer yourself. Bring them to the engineer — don’t guess.',
          'Record answers in the PRD “Open questions” section and update effort estimates.',
        ]} />
      </Section>
    </div>
  );
}
