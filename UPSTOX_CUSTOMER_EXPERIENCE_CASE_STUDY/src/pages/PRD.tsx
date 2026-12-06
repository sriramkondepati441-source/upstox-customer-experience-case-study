import { PageHeader, Section, Concept, Table, Tag, Callout, Code } from '../components/ui';

export default function PRD() {
  return (
    <div>
      <PageHeader
        num="06"
        title="Product Requirements Document"
        tags={['hypothesis', 'illustrative']}
        intro={<>A PRD explains <em>what</em> we are building, <em>why</em>, and <em>how we’ll know it worked</em> — so design, engineering, compliance and support can align. This is a concept PRD for an independent study.</>}
      />

      <Concept title="What a PRD is" example="Engineering reads the requirements and acceptance criteria; design reads user stories and content rules; leadership reads the summary and metrics.">
        A PRD is a shared document, not a contract. It should be short enough to read in 15 minutes, specific enough to build from, and honest about unknowns.
      </Concept>

      <div className="rounded-2xl border-2 border-ink bg-card p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-line pb-4">
          <span className="font-display text-2xl font-bold">PRD — Rejected Order Recovery</span>
          <span className="rounded bg-paper-2 px-2 py-0.5 font-mono text-xs">v0.3 · Concept · Dec 2026</span>
          <span className="rounded bg-paper-2 px-2 py-0.5 font-mono text-xs">Owner: Student PM (independent)</span>
        </div>

        <Section title="1. Summary">
          <p>Replace technical rejection messages with a recovery screen that explains <strong>what happened, why, and what to do next</strong> — with safe, specific actions. Phase 1 covers equity orders and three reason groups: insufficient funds, price outside allowed range, and unknown/unmapped.</p>
        </Section>

        <Section title="2. Problem">
          <p><Tag kind="hypothesis" /> Customers may not understand rejected orders and next steps, leading to repeated failed attempts, support contacts, possible duplicate orders and lower trust. See modules 01–05.</p>
        </Section>

        <Section title="3. Goals & non-goals">
          <div className="grid gap-4 md:grid-cols-2">
            <div><div className="mb-1 font-semibold text-safe">Goals</div><ul><li>Increase informed recovery after rejection</li><li>Reduce rejection-related support contacts</li><li>Reduce rapid repeated failed submissions</li><li>Improve customer understanding (measured by survey)</li></ul></div>
            <div><div className="mb-1 font-semibold text-accent">Non-goals</div><ul><li>Increasing trading volume or order count</li><li>Changing risk/margin rules</li><li>Giving investment advice</li><li>Auto-retrying or auto-correcting orders</li></ul></div>
          </div>
        </Section>

        <Section title="4. Target users">
          <p>All retail customers placing equity orders; design priority for newer investors (Priya), speed for active traders (Rahul) and accessibility for occasional investors (Meena). <Tag kind="fictional" /></p>
        </Section>

        <Section title="5. User stories">
          <Table compact head={['ID', 'As a…', 'I want…', 'So that…']} rows={[
            ['US-1', 'new investor', 'to know in plain words why my order failed', 'I don’t feel I did something wrong'],
            ['US-2', 'customer short of funds', 'to see how much more I need or the max quantity I can buy', 'I can fix it without doing maths'],
            ['US-3', 'active trader', 'to see the allowed price range and fix my price in one tap', 'I don’t lose time'],
            ['US-4', 'any customer with an unclear rejection', 'to be sure nothing was placed and how to safely retry', 'I avoid duplicate orders'],
            ['US-5', 'customer who needs help', 'to contact support with the details already attached', 'I don’t have to explain from scratch'],
            ['US-6', 'regional-language user', 'to read the explanation in my preferred language', 'I fully understand it'],
          ]} />
        </Section>

        <Section title="6. Functional requirements">
          <Table compact head={['ID', 'Requirement', 'Priority']} rows={[
            ['FR-1', 'Map every rejection reason code to a customer category (funds, price range, unknown, others).', 'Must'],
            ['FR-2', 'Show status headline “Your order wasn’t placed” + reassurance line on every rejection.', 'Must'],
            ['FR-3', 'Funds: show required, available, shortfall and max affordable quantity.', 'Must'],
            ['FR-4', 'Price range: show allowed lower/upper price and the entered price.', 'Must'],
            ['FR-5', 'One-tap fix returns to the order ticket with the suggested value pre-filled and highlighted; never auto-submits.', 'Must'],
            ['FR-6', 'Unknown: show reference ID; prompt order-book check before retry.', 'Must'],
            ['FR-7', 'Always show neutral “Cancel — keep my money” option.', 'Must'],
            ['FR-8', 'Expandable details including the raw technical code.', 'Should'],
            ['FR-9', 'Contextual help hand-off with pre-filled reference.', 'Should'],
            ['FR-10', 'Inline price-range hint on the order ticket (prevention).', 'Should'],
            ['FR-11', 'Regional language support for rejection copy.', 'Could'],
          ]} />
        </Section>

        <Section title="7. Acceptance criteria (examples)">
          <Concept title="Given / When / Then">A simple format that turns requirements into testable statements. QA engineers and developers love it because it removes ambiguity.</Concept>
          <Code lang="gherkin" code={`Feature: Insufficient funds recovery
  Scenario: Customer short of funds sees max quantity
    Given available funds are ₹6,250
    And the customer submits BUY 20 @ ₹510 (delivery)
    When the order is rejected for insufficient funds
    Then the screen shows "Your order wasn't placed"
    And shows required ₹10,200, available ₹6,250, shortfall ₹3,950
    And offers "Change quantity to 12"
    And tapping it returns to the ticket with quantity 12 highlighted
    And no order is submitted until the customer taps Buy again

Feature: Unknown rejection safety
  Scenario: Retry gated behind order-book check
    Given the rejection code is not in the mapping table
    When the recovery screen is shown
    Then the reason says the exact cause could not be confirmed
    And a reference ID is displayed
    And "Try again once" is disabled until the order book is viewed`} />
        </Section>

        <Section title="8. Content guidelines">
          <ul>
            <li>Reading level: simple; sentences under 20 words; no jargon without explanation.</li>
            <li>Order: what happened → why (with numbers) → what you can do.</li>
            <li>Tone: calm, non-blaming (“This order needs…”, not “You don’t have enough…”).</li>
            <li>No advice language (“you should buy”). Explain rules, not decisions.</li>
            <li>Copy reviewed by compliance before launch.</li>
          </ul>
        </Section>

        <Section title="9. Analytics events">
          <Table compact head={['Event', 'Key properties']} rows={[
            [<code>order_rejection_viewed</code>, 'reason_category, raw_code, variant, segment'],
            [<code>details_toggled</code>, 'open'],
            [<code>next_step_clicked</code>, 'step (reduce_qty, fix_price, add_funds, check_orderbook, retry_once, help, informed_cancel)'],
            [<code>order_resubmitted</code>, 'seconds_since_rejection, changed_fields'],
            [<code>order_accepted</code>, 'after_rejection (bool)'],
            [<code>support_contact_created</code>, 'reference_id, from_recovery_screen'],
          ]} />
        </Section>

        <Section title="10. Non-functional requirements">
          <ul>
            <li><strong>Performance:</strong> recovery screen renders within 300 ms of rejection response (target).</li>
            <li><strong>Accuracy:</strong> numbers must come from the same source used by the risk check — never estimated on the client.</li>
            <li><strong>Accessibility:</strong> screen-reader labels, colour-independent meaning, 44px touch targets.</li>
            <li><strong>Fallback:</strong> if mapping fails, show the unknown-reason screen — never a blank or raw error.</li>
            <li><strong>Privacy:</strong> analytics exclude balances in raw form (use buckets).</li>
          </ul>
        </Section>

        <Section title="11. Risks, dependencies & open questions">
          <Table compact head={['Item', 'Type', 'Mitigation / next step']} rows={[
            ['Rejection codes may be numerous or inconsistent', 'Dependency', 'Start with top codes by volume (needs internal data)'],
            ['Wrong numbers would damage trust', 'Risk', 'Server-provided values only; QA on edge cases'],
            ['Regulatory wording requirements', 'Dependency', 'Compliance review of all copy'],
            ['Could one-tap fixes be seen as nudging to trade?', 'Risk', 'Equal-weight cancel; guardrail metrics; no volume goal'],
            ['What share of rejections are truly unmappable?', 'Open question', <Tag kind="verify" />],
          ]} />
        </Section>

        <Section title="12. Release plan">
          <p>Internal dogfood → 5% A/B experiment (2–4 weeks) → review metrics & guardrails → 50% → 100%. Kill switch via feature flag. See modules 09–10.</p>
        </Section>
      </div>
      <Callout tone="info" title="How to write your own PRD">Copy the 12 headings above into a Google Doc. Fill sections 1–3 first and share with a friend: if they can explain the problem back to you, continue. Keep it under 4 pages.</Callout>
    </div>
  );
}
