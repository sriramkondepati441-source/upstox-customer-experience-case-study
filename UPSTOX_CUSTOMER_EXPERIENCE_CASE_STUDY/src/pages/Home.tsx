import { Link } from 'react-router-dom';
import { ArrowRight, Target, PlayCircle, GraduationCap } from 'lucide-react';
import { MODULES } from '../lib/modules';
import { Callout, Section, TagLegend, Tag, Table, Steps } from '../components/ui';

export default function Home() {
  return (
    <div>
      <div className="slide-enter relative mb-12 overflow-hidden rounded-2xl border-2 border-ink bg-card p-7 shadow-[8px_8px_0_0_var(--color-ink)] md:p-10">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-soft" />
        <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-hyp-soft" />
        <div className="relative">
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-paper">Independent fintech product case study</span>
            <span className="rounded-full border border-ink px-3 py-1 font-mono text-[11px] uppercase tracking-widest">Not affiliated with Upstox</span>
          </div>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
            Upstox Customer Experience Improvement
          </h1>
          <p className="mt-3 font-display text-xl italic text-ink-2 md:text-2xl">An Independent Fintech Product Case Study</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            A start-to-finish product management project about one small but stressful moment: <strong className="text-ink">when a trading order is rejected</strong>. Can we help customers understand <em>why</em>, and what to safely do next?
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/prototype" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-white shadow-[3px_3px_0_0_var(--color-ink)] transition hover:translate-y-[-1px]">
              <PlayCircle size={18} /> Try the recovery demo
            </Link>
            <Link to="/discovery" className="inline-flex items-center gap-2 rounded-lg border-2 border-ink px-5 py-3 font-semibold hover:bg-paper-2">
              Start the case study <ArrowRight size={18} />
            </Link>
            <Link to="/presentation" className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold underline decoration-2 underline-offset-4">
              Jump to the presentation
            </Link>
          </div>
        </div>
      </div>

      <Section title="The core hypothesis" kicker="What this whole project tests">
        <div className="rounded-xl border-2 border-hyp bg-hyp-soft/60 p-5">
          <div className="mb-2 flex items-center gap-2"><Target size={18} className="text-hyp" /><Tag kind="hypothesis" /></div>
          <p className="!mb-0 font-display text-xl leading-snug text-ink">
            “Some customers may struggle to understand why a trading order was rejected and what they should do next. If we explain rejections in plain language and offer safe, specific next steps, more customers will recover confidently — without extra support contacts or risky repeat orders.”
          </p>
        </div>
        <p className="mt-4">This is <strong>not a proven fact</strong>. I have not interviewed Upstox customers or seen any internal data. Every module explains how the hypothesis <em>would</em> be tested, and keeps a strict line between what is assumed and what is known.</p>
      </Section>

      <Section title="How to read the labels" kicker="Honesty system">
        <p>Product managers lose trust quickly if they present guesses as facts. Every claim in this project carries one of these labels:</p>
        <TagLegend />
      </Section>

      <Section title="About the creator" kicker="Context">
        <div className="flex gap-4 rounded-xl border border-line bg-card p-5">
          <GraduationCap className="mt-1 shrink-0 text-accent" />
          <div>
            <p className="!mb-2">Second-year B.Tech student at <strong>Kalasalingam University</strong>. Beginner in product management, with basic Python knowledge and hands-on experience building small AI projects.</p>
            <p className="!mb-0">Goal: show the thinking expected of a <strong>Product Intern – Customer Experience</strong> — curiosity about customers, structured problem solving, comfort with data, and honest communication. This project is written so that another beginner can follow every step.</p>
          </div>
        </div>
      </Section>

      <Section title="What is a rejected order? (Plain-language primer)" kicker="Domain basics">
        <p>When you place a buy or sell order in a trading app, it passes through several checks before it reaches the stock exchange. If any check fails, the order is <strong>rejected</strong> — it is not placed, and no shares are bought or sold.</p>
        <Table
          head={['Common reason (general)', 'What it means in simple words', 'Label']}
          rows={[
            ['Insufficient funds / margin', 'You don’t have enough money available in your trading account to cover this order.', <Tag kind="public" />],
            ['Price outside allowed range', 'Exchanges set limits (often called price bands or circuit limits) on how far a price can move in a day. A limit price outside this range is not accepted.', <Tag kind="public" />],
            ['Unknown / unclear reason', 'The customer sees a code or vague message and can’t tell what went wrong. This is the scenario this study worries about most.', <Tag kind="hypothesis" />],
          ]}
        />
        <Callout tone="info" title="Always verify domain rules">Exact rules (band percentages, margin calculation, rejection codes) differ by exchange, segment and broker, and change over time. Before using any rule in real work, confirm it in official NSE/BSE circulars, SEBI material, and the broker’s own help centre.</Callout>
      </Section>

      <Section title="How to use this project" kicker="Exact instructions">
        <Steps items={[
          'Read modules 01 → 13 in order. Each one starts with a short concept explanation and an example.',
          'Try the interactive pieces: the recovery prototype (07), the synthetic dataset explorer (08), the sample-size calculator (09) and the RICE scorer (10).',
          'Copy the Python and SQL snippets in module 08 and run them on the downloadable synthetic CSV to practise analysis yourself.',
          'Use module 13 as a ready slide deck for interviews — press the arrow keys to move through slides.',
          'When you talk about this project, always say: “This is an independent concept with synthetic data; here is how I would validate it.”',
        ]} />
      </Section>

      <Section title="Module map" kicker="14 parts, end to end">
        <div className="grid gap-3 sm:grid-cols-2">
          {MODULES.slice(1).map((m) => (
            <Link key={m.path} to={m.path} className="group flex items-start gap-3 rounded-xl border border-line bg-card p-4 transition hover:-translate-y-0.5 hover:border-ink hover:shadow-[3px_3px_0_0_var(--color-ink)]">
              <span className="font-mono text-sm font-bold text-accent">{m.num}</span>
              <span className="font-semibold leading-snug group-hover:text-accent">{m.title}</span>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
