import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Lightbulb, ListChecks, AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import { MODULES } from '../lib/modules';

export type TagKind = 'hypothesis' | 'synthetic' | 'fictional' | 'illustrative' | 'public' | 'verify';

const TAGS: Record<TagKind, { label: string; cls: string; tip: string }> = {
  hypothesis: { label: 'Hypothesis', cls: 'bg-hyp-soft text-hyp border-hyp/40', tip: 'An unproven belief that needs testing with real customers.' },
  synthetic: { label: 'Synthetic data', cls: 'bg-syn-soft text-syn border-syn/40', tip: 'Computer-generated numbers. Not real customer or company data.' },
  fictional: { label: 'Fictional persona', cls: 'bg-fic-soft text-fic border-fic/40', tip: 'An invented character used for design thinking. Not a real person.' },
  illustrative: { label: 'Illustrative', cls: 'bg-ill-soft text-ill border-ill/40', tip: 'Example values or results for teaching only.' },
  public: { label: 'General public knowledge', cls: 'bg-safe-soft text-safe border-safe/40', tip: 'Widely documented concept. Always confirm with official sources (exchange / SEBI / broker help pages).' },
  verify: { label: 'To be verified', cls: 'bg-accent-soft text-accent border-accent/40', tip: 'Needs real research before it can be treated as a finding.' },
};

export function Tag({ kind, className = '' }: { kind: TagKind; className?: string }) {
  const t = TAGS[kind];
  return (
    <span title={t.tip} className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap ${t.cls} ${className}`}>
      {t.label}
    </span>
  );
}

export function TagLegend() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {(Object.keys(TAGS) as TagKind[]).map((k) => (
        <div key={k} className="flex items-start gap-3 rounded-lg border border-line bg-card p-3">
          <Tag kind={k} />
          <span className="text-sm text-ink-2">{TAGS[k].tip}</span>
        </div>
      ))}
    </div>
  );
}

export function PageHeader({ num, title, intro, tags = [] }: { num: string; title: string; intro: ReactNode; tags?: TagKind[] }) {
  return (
    <header className="slide-enter mb-10 border-b-2 border-ink pb-8">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent">MODULE {num}</span>
        {tags.map((t) => <Tag key={t} kind={t} />)}
      </div>
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-5xl">{title}</h1>
      <div className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">{intro}</div>
    </header>
  );
}

export function Section({ title, kicker, children, id }: { title: string; kicker?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      {kicker && <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{kicker}</div>}
      <h2 className="mb-4 font-display text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
      <div className="prose-cs">{children}</div>
    </section>
  );
}

export function Concept({ title, children, example }: { title: string; children: ReactNode; example?: ReactNode }) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-ink/80 bg-card shadow-[4px_4px_0_0_var(--color-ink)]">
      <div className="flex items-center gap-2 border-b border-ink/20 bg-ink px-4 py-2 text-paper">
        <Lightbulb size={16} className="text-hyp-soft" />
        <span className="font-mono text-[11px] uppercase tracking-widest">Concept in simple words</span>
        <span className="ml-1 font-semibold">· {title}</span>
      </div>
      <div className="p-4 text-[15px] leading-relaxed text-ink-2">{children}</div>
      {example && (
        <div className="border-t border-dashed border-line bg-paper/60 p-4 text-[15px] leading-relaxed text-ink-2">
          <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">Example</span>
          {example}
        </div>
      )}
    </div>
  );
}

export function Steps({ title = 'Exact instructions', items }: { title?: string; items: ReactNode[] }) {
  return (
    <div className="my-5 rounded-xl border border-safe/40 bg-safe-soft/50 p-4">
      <div className="mb-3 flex items-center gap-2 font-semibold text-safe"><ListChecks size={18} /> {title}</div>
      <ol className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-safe font-mono text-xs font-bold text-white">{i + 1}</span>
            <span>{it}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Callout({ tone = 'info', title, children }: { tone?: 'info' | 'warn' | 'safe'; title: string; children: ReactNode }) {
  const map = {
    info: { cls: 'border-syn/40 bg-syn-soft/60', icon: <Info size={18} className="text-syn" /> },
    warn: { cls: 'border-accent/40 bg-accent-soft/60', icon: <AlertTriangle size={18} className="text-accent" /> },
    safe: { cls: 'border-safe/40 bg-safe-soft/60', icon: <ShieldCheck size={18} className="text-safe" /> },
  }[tone];
  return (
    <div className={`my-5 rounded-xl border p-4 ${map.cls}`}>
      <div className="mb-1 flex items-center gap-2 font-semibold text-ink">{map.icon}{title}</div>
      <div className="text-[15px] leading-relaxed text-ink-2">{children}</div>
    </div>
  );
}

export function Code({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-ink bg-[#0f1b2e]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-hyp-soft">{lang}</span>
        <button
          onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          className="flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] text-white/80 hover:bg-white/10"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#e6edf7]"><code>{code}</code></pre>
    </div>
  );
}

export function Table({ head, rows, compact }: { head: ReactNode[]; rows: ReactNode[][]; compact?: boolean }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-paper-2">
          <tr>{head.map((h, i) => <th key={i} className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line align-top">
              {r.map((c, j) => <td key={j} className={`${compact ? 'px-3 py-2' : 'px-3 py-3'} leading-relaxed text-ink-2`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-card p-5 ${className}`}>{children}</div>;
}

export function PageNav() {
  const { pathname } = useLocation();
  const i = MODULES.findIndex((m) => m.path === pathname);
  const prev = MODULES[i - 1];
  const next = MODULES[i + 1];
  return (
    <nav className="no-print mt-16 grid gap-3 border-t-2 border-ink pt-6 sm:grid-cols-2">
      {prev ? (
        <Link to={prev.path} className="group rounded-xl border border-line bg-card p-4 hover:border-ink">
          <div className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-muted"><ArrowLeft size={13} /> Previous · {prev.num}</div>
          <div className="mt-1 font-semibold group-hover:text-accent">{prev.title}</div>
        </Link>
      ) : <span />}
      {next && (
        <Link to={next.path} className="group rounded-xl border border-line bg-card p-4 text-right hover:border-ink">
          <div className="flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-widest text-muted">Next · {next.num} <ArrowRight size={13} /></div>
          <div className="mt-1 font-semibold group-hover:text-accent">{next.title}</div>
        </Link>
      )}
    </nav>
  );
}
