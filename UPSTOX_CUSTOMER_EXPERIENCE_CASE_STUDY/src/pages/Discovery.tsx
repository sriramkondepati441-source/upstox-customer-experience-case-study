import { PageHeader, Section, Concept, Steps, Table, Tag, Callout, Card } from '../components/ui';

export default function Discovery() {
  return (
    <div>
      <PageHeader
        num="01"
        title="Product Thinking & Problem Discovery"
        tags={['hypothesis']}
        intro={<>Before designing anything, a product manager asks: <em>Is this a real problem? For whom? How big? How do we know?</em> This module turns a vague feeling (“rejection messages are confusing”) into a testable problem statement.</>}
      />

      <Section title="Problem first, solution later" kicker="Mindset">
        <Concept title="Problem space vs solution space" example={<>“Add an AI chatbot for rejections” is a <strong>solution</strong>. “New investors don’t know what to do after a rejection” is a <strong>problem</strong>. If the problem is wrong, even a brilliant chatbot is wasted effort.</>}>
          The <strong>problem space</strong> is about the customer: their goal, their struggle, their context. The <strong>solution space</strong> is about what we build. Beginners often jump straight to solutions. Good PMs stay in the problem space long enough to be confident it is real and worth solving.
        </Concept>
        <Concept title="Hypothesis vs finding" example={<>Hypothesis: “Customers may not understand price-band rejections.” Finding (only after research): “7 of 10 interviewed first-year investors could not explain why their order was rejected.”</>}>
          A <strong>hypothesis</strong> is a guess you can test. A <strong>finding</strong> is something you observed with evidence. In this project there are <strong>no verified findings about Upstox customers</strong> — only hypotheses and a plan to test them.
        </Concept>
      </Section>

      <Section title="Where the idea came from" kicker="Signal">
        <p>Ideas usually start from a <strong>signal</strong>. Mine was personal and general, not data from any company:</p>
        <ul>
          <li>Trading apps, like most software, show error messages that are often written for systems, not people (a general UX pattern).</li>
          <li>Order rejections are a moment involving money and time pressure, so confusion could feel more stressful than a normal app error.</li>
          <li>A Product Intern – Customer Experience role focuses on exactly these moments where customers get stuck.</li>
        </ul>
        <Callout tone="warn" title="Honesty check">None of the above proves that Upstox customers have this problem. It is a reasonable starting point for research — nothing more.</Callout>
      </Section>

      <Section title="The problem statement" kicker="Template + filled example">
        <Concept title="Problem statement template">
          <strong>[Who]</strong> is trying to <strong>[goal]</strong>, but <strong>[barrier]</strong>, because <strong>[root cause]</strong>. This leads to <strong>[impact]</strong>.
        </Concept>
        <div className="rounded-xl border-2 border-ink bg-card p-5">
          <div className="mb-2 flex gap-2"><Tag kind="hypothesis" /></div>
          <p className="!mb-0 font-display text-lg leading-relaxed text-ink">
            <strong>Retail investors — especially those newer to trading —</strong> are trying to <strong>place an order and know its outcome with confidence</strong>, but <strong>when an order is rejected they may not understand why or what to do next</strong>, because <strong>rejection messages may be technical, brief or lack actionable guidance</strong>. This may lead to <strong>repeated failed attempts, missed intentions, support contacts and reduced trust</strong>.
          </p>
        </div>
      </Section>

      <Section title="5 Whys (hypothetical walk-through)" kicker="Root cause thinking">
        <Concept title="5 Whys" example="Why did the customer call support? → They didn’t know why the order failed. → Why? The message showed only a code. …">
          Ask “why?” repeatedly to move from a symptom to a deeper cause. Stop when the answer is something the product team can actually change.
        </Concept>
        <ol className="space-y-2">
          {[
            ['Why might a customer contact support after placing an order?', 'Because the order was rejected and they don’t know why.'],
            ['Why don’t they know why?', 'Because the message may show a short code or system wording.'],
            ['Why is the message like that?', 'Because rejection reasons come from risk systems or the exchange as technical codes, and may be shown with little translation.'],
            ['Why isn’t there translation?', 'Because mapping every code into plain language and actions needs content, design and engineering effort that may not have been prioritised.'],
            ['Why might it not be prioritised?', 'Because the impact (support load, failed retries, trust) may not be measured end-to-end. → Opportunity: measure it, then fix it.'],
          ].map(([q, a], i) => (
            <li key={i} className="rounded-lg border border-line bg-card p-3">
              <div className="font-semibold text-ink">{i + 1}. {q}</div>
              <div className="text-sm text-ink-2">→ {a} <Tag kind="hypothesis" className="ml-1" /></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Assumption map" kicker="Separate guesses from knowledge">
        <p>List every belief the project depends on, label it honestly, and plan how to check it. The riskiest assumptions (important + unknown) get tested first.</p>
        <Table
          head={['#', 'Belief', 'Label', 'Risk if wrong', 'How to verify']}
          rows={[
            ['A1', 'Orders get rejected for reasons such as insufficient funds and price outside allowed range.', <Tag kind="public" />, 'Low', 'Broker help centre & exchange docs'],
            ['A2', 'Some customers do not understand rejection messages.', <Tag kind="hypothesis" />, 'High — the whole project rests on it', 'Interviews, review mining, usability test'],
            ['A3', 'Confused customers retry repeatedly or contact support.', <Tag kind="hypothesis" />, 'High', 'Event data (internal), support tag analysis'],
            ['A4', 'Newer investors struggle more than experienced ones.', <Tag kind="hypothesis" />, 'Medium', 'Segment analysis by tenure'],
            ['A5', 'Plain-language explanations + next steps improve recovery.', <Tag kind="hypothesis" />, 'High', 'Prototype test, then A/B experiment'],
            ['A6', 'Rejection reason codes can be reliably mapped to customer-friendly categories.', <Tag kind="verify" />, 'High (feasibility)', 'Engineering discussion, code inventory'],
            ['A7', 'Some rejections cannot be explained precisely (“unknown”).', <Tag kind="hypothesis" />, 'Medium', 'Code inventory share of unmapped codes'],
          ]}
        />
      </Section>

      <Section title="Opportunity solution tree" kicker="From outcome to ideas">
        <Concept title="Opportunity solution tree">
          A diagram that starts with one desired <strong>outcome</strong>, branches into customer <strong>opportunities</strong> (needs/pains), then into <strong>solutions</strong>, and finally into <strong>experiments</strong>. It stops you from falling in love with a single idea.
        </Concept>
        <div className="overflow-x-auto">
          <div className="min-w-[720px] space-y-4">
            <div className="mx-auto w-fit rounded-xl bg-ink px-5 py-3 text-center font-semibold text-paper">Outcome: More customers recover confidently after a rejected order</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { o: '“I don’t know why it failed”', s: ['Plain-language reason with numbers', 'Expandable details'], e: 'Comprehension test: can users explain the reason?' },
                { o: '“I don’t know what to do now”', s: ['One-tap fixes (adjust qty/price)', 'Learn links'], e: 'Prototype task success rate' },
                { o: '“I’m worried it went through twice”', s: ['Clear “not placed” status', 'Order-book check before retry'], e: 'Duplicate-retry rate in A/B test' },
              ].map((b) => (
                <div key={b.o} className="space-y-2">
                  <div className="rounded-lg border-2 border-hyp bg-hyp-soft p-3 text-center text-sm font-semibold">{b.o}</div>
                  {b.s.map((s) => <div key={s} className="rounded-lg border border-safe bg-safe-soft p-2 text-center text-sm">{s}</div>)}
                  <div className="rounded-lg border border-dashed border-syn bg-syn-soft p-2 text-center text-xs">Test: {b.e}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Scope: what this project is and isn’t" kicker="Focus">
        <div className="grid gap-4 md:grid-cols-2">
          <Card><div className="mb-2 font-semibold text-safe">In scope</div><ul className="list-disc pl-5 text-sm text-ink-2"><li>Post-rejection screen for equity orders</li><li>Three reason types: insufficient funds, price outside range, unknown</li><li>Safe next steps and help hand-off</li><li>Measurement plan</li></ul></Card>
          <Card><div className="mb-2 font-semibold text-accent">Out of scope</div><ul className="list-disc pl-5 text-sm text-ink-2"><li>Changing risk rules or margin calculation</li><li>Investment recommendations</li><li>F&amp;O-specific rejections (future phase)</li><li>Any real integration with Upstox systems</li></ul></Card>
        </div>
        <Steps items={[
          'Write your own problem statement using the template. Keep it to one or two sentences.',
          'List at least 6 assumptions. Label each: hypothesis, public knowledge, or to-be-verified.',
          'Circle the 2 assumptions that are most important AND least known. Those decide your research plan (next module).',
        ]} />
      </Section>
    </div>
  );
}
