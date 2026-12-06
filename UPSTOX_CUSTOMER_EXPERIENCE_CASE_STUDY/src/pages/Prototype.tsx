import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle, CheckCircle2, ChevronDown, Wallet, SlidersHorizontal, HelpCircle, RotateCcw,
  BookOpen, ListOrdered, XCircle, Loader2, Info, Activity, LifeBuoy, ArrowLeft,
} from 'lucide-react';
import { PageHeader, Section, Concept, Steps, Table, Tag, Callout } from '../components/ui';

type Scenario = 'funds' | 'band' | 'unknown';
type Mode = 'proposed' | 'generic';
type Stage = 'ticket' | 'loading' | 'rejected' | 'accepted' | 'orderbook' | 'help' | 'learn';
type Reason = 'funds' | 'band' | 'unknown';

// All values below are ILLUSTRATIVE and refer to a fictional instrument.
const INSTRUMENT = { symbol: 'SAMPLEINFRA', name: 'Sample Infra Ltd (fictional)', prevClose: 500, ltp: 512.4, bandPct: 10 };
const LOWER = INSTRUMENT.prevClose * (1 - INSTRUMENT.bandPct / 100);
const UPPER = INSTRUMENT.prevClose * (1 + INSTRUMENT.bandPct / 100);
const START_FUNDS = 6250;

const PRESETS: Record<Scenario, { qty: number; price: number; label: string; desc: string }> = {
  funds: { qty: 20, price: 510, label: 'Insufficient funds', desc: '20 shares × ₹510 needs ₹10,200 but only ₹6,250 is available.' },
  band: { qty: 5, price: 580, label: 'Price outside allowed range', desc: 'Limit price ₹580 is above the illustrative upper band of ₹550.' },
  unknown: { qty: 5, price: 505, label: 'Unknown reason', desc: 'The system returns a code that cannot be mapped to a known reason.' },
};

const GENERIC_MSG: Record<Reason, string> = {
  funds: 'Order rejected. ERR_RMS_104: Margin shortfall. Ref RX-88213',
  band: 'Order rejected. PRC_LMT_EXCD. Ref RX-88214',
  unknown: 'Order rejected. Code 9X-UNMAPPED. Ref RX-88215',
};

const inr = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
const now = () => new Date().toLocaleTimeString('en-IN', { hour12: false });

export default function Prototype() {
  const [scenario, setScenario] = useState<Scenario>('funds');
  const [mode, setMode] = useState<Mode>('proposed');
  const [qty, setQty] = useState(PRESETS.funds.qty);
  const [price, setPrice] = useState(PRESETS.funds.price);
  const [funds, setFunds] = useState(START_FUNDS);
  const [stage, setStage] = useState<Stage>('ticket');
  const [reason, setReason] = useState<Reason | null>(null);
  const [orderbookChecked, setOrderbookChecked] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [events, setEvents] = useState<{ t: string; name: string; props: string }[]>([]);
  const [highlight, setHighlight] = useState<'qty' | 'price' | null>(null);
  const [attempts, setAttempts] = useState(0);

  const log = (name: string, props: Record<string, string | number | boolean> = {}) =>
    setEvents((e) => [{ t: now(), name, props: JSON.stringify({ variant: mode, scenario, ...props }) }, ...e].slice(0, 30));

  const flash = (m: string) => { setToast(m); };
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(null), 3200); return () => clearTimeout(id); }, [toast]);

  const reset = (s: Scenario = scenario) => {
    setScenario(s); setQty(PRESETS[s].qty); setPrice(PRESETS[s].price); setFunds(START_FUNDS);
    setStage('ticket'); setReason(null); setOrderbookChecked(false); setHighlight(null); setAttempts(0); setShowDetails(true);
  };

  const required = qty * price;
  const maxQty = Math.floor(funds / price);
  const refId = useMemo(() => 'DEMO-' + Math.random().toString(36).slice(2, 8).toUpperCase(), [scenario, attempts]);

  const place = () => {
    setStage('loading'); setHighlight(null);
    setAttempts((a) => a + 1);
    log('order_submit_clicked', { qty, price });
    setTimeout(() => {
      let r: Reason | null = null;
      if (scenario === 'unknown' && !orderbookChecked) r = 'unknown';
      else if (price < LOWER || price > UPPER) r = 'band';
      else if (required > funds) r = 'funds';
      if (r) { setReason(r); setStage('rejected'); log('order_rejection_viewed', { reason: r }); }
      else { setStage('accepted'); log('order_accepted_simulated', { qty, price }); }
    }, 900);
  };

  const step = (name: string, fn: () => void) => { log('next_step_clicked', { step: name }); fn(); };

  return (
    <div>
      <PageHeader
        num="07"
        title="UX Design & Interactive Prototype"
        tags={['illustrative', 'hypothesis']}
        intro={<>Design principles for a better rejection moment, followed by a working clickable prototype. Switch between a <strong>generic-style message</strong> and the <strong>proposed recovery screen</strong> to feel the difference. Nothing here touches a real account.</>}
      />

      <Section title="Design principles" kicker="UX foundation">
        <Concept title="What happened → Why → What now" example={<>Instead of “ERR_RMS_104”, say: “Your order wasn’t placed. You need ₹10,200 but have ₹6,250 available. You can reduce quantity to 12 or add funds.”</>}>
          A good error message answers three questions in order: <strong>What happened?</strong> (the order was not placed, no money moved), <strong>Why?</strong> (the specific reason, with the numbers), and <strong>What can I do now?</strong> (one to three safe, specific options). This simple structure comes from well-known UX writing guidance.
        </Concept>
        <Table
          head={['Principle', 'How it shows up in the prototype']}
          rows={[
            ['Reassure first', 'Headline confirms “Your order wasn’t placed — no money was deducted.” This reduces panic.'],
            ['Be specific with numbers', 'Shows required vs available amount, or the allowed price range vs the price entered.'],
            ['Offer safe next steps, never pressure', 'Options include “Cancel — keep my money” with the same visual weight. We never push the user to trade.'],
            ['Prevent duplicate orders', 'For unknown reasons, the user is guided to check the order book before retrying.'],
            ['Progressive disclosure', 'Details are collapsible so beginners aren’t overwhelmed and experts can see the data.'],
            ['Accessible', 'Icons are paired with text, colour is never the only signal, buttons are large touch targets, copy is at a simple reading level.'],
          ]}
        />
      </Section>

      <Section title="Interactive recovery demo" kicker="Try it">
        <Callout tone="warn" title="Simulation only">Fictional instrument, illustrative prices, simulated balance. No order, payment or support request is ever sent anywhere. Price band and funds logic are simplified for teaching.</Callout>

        <div className="no-print mb-5 grid gap-3 md:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">1 · Choose a scenario</div>
            <div className="grid gap-2 sm:grid-cols-3">
              {(Object.keys(PRESETS) as Scenario[]).map((s) => (
                <button key={s} onClick={() => { reset(s); log('scenario_selected', { picked: s }); }}
                  className={`rounded-xl border-2 p-3 text-left transition ${scenario === s ? 'border-ink bg-card shadow-[3px_3px_0_0_var(--color-ink)]' : 'border-line bg-card/60 hover:border-ink/50'}`}>
                  <div className="font-semibold">{PRESETS[s].label}</div>
                  <div className="mt-1 text-xs leading-snug text-muted">{PRESETS[s].desc}</div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">2 · Message style</div>
            <div className="inline-flex rounded-xl border-2 border-ink bg-card p-1">
              {(['generic', 'proposed'] as Mode[]).map((m) => (
                <button key={m} onClick={() => { setMode(m); reset(); }}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === m ? 'bg-ink text-paper' : 'text-ink-2'}`}>
                  {m === 'generic' ? 'Generic (before)' : 'Proposed (after)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* PHONE */}
          <div className="mx-auto w-full max-w-[380px]">
            <div className="relative rounded-[2.4rem] border-[10px] border-ink bg-ink shadow-[10px_10px_0_0_rgba(19,35,61,0.18)]">
              <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
              <div className="relative h-[640px] overflow-hidden rounded-[1.7rem] bg-[#f7f8fb] text-[#141a26]">
                <div className="flex items-center justify-between bg-white px-5 pb-3 pt-9 text-xs">
                  <span className="font-mono text-[10px] text-[#6b7285]">DEMO APP · NOT REAL</span>
                  <span className="rounded bg-hyp-soft px-1.5 py-0.5 font-mono text-[9px] font-bold text-hyp">SIMULATION</span>
                </div>
                <AnimatePresence mode="wait">
                  {stage === 'ticket' && (
                    <motion.div key="ticket" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="p-5">
                      <div className="text-xs text-[#6b7285]">NSE-style · Equity · Delivery</div>
                      <div className="mt-1 text-lg font-bold">{INSTRUMENT.symbol}</div>
                      <div className="text-xs text-[#6b7285]">{INSTRUMENT.name}</div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-2xl font-bold">{inr(INSTRUMENT.ltp)}</span>
                        <span className="text-xs font-semibold text-safe">+2.48%</span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white p-1 text-sm font-semibold">
                        <span className="rounded-lg bg-safe py-2 text-center text-white">BUY</span>
                        <span className="py-2 text-center text-[#9aa1b2]">SELL</span>
                      </div>
                      <label className="mt-4 block text-xs font-semibold text-[#6b7285]">Quantity</label>
                      <input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                        className={`mt-1 w-full rounded-xl border bg-white px-3 py-2.5 text-base font-semibold ${highlight === 'qty' ? 'border-safe ring-4 ring-safe/20' : 'border-[#dfe3ec]'}`} />
                      <label className="mt-3 block text-xs font-semibold text-[#6b7285]">Limit price (₹)</label>
                      <input type="number" step="0.05" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)}
                        className={`mt-1 w-full rounded-xl border bg-white px-3 py-2.5 text-base font-semibold ${highlight === 'price' ? 'border-safe ring-4 ring-safe/20' : 'border-[#dfe3ec]'}`} />
                      {mode === 'proposed' && (
                        <div className="mt-1 text-[11px] text-[#6b7285]">Allowed today (illustrative): {inr(LOWER)} – {inr(UPPER)}</div>
                      )}
                      <div className="mt-4 space-y-1 rounded-xl bg-white p-3 text-xs">
                        <div className="flex justify-between"><span className="text-[#6b7285]">Order value</span><span className="font-semibold">{inr(required)}</span></div>
                        <div className="flex justify-between"><span className="text-[#6b7285]">Available funds (simulated)</span><span className="font-semibold">{inr(funds)}</span></div>
                      </div>
                      <button onClick={place} className="mt-5 w-full rounded-xl bg-safe py-3.5 font-bold text-white shadow-md active:scale-[0.99]">
                        Place buy order (simulated)
                      </button>
                      <p className="mt-2 text-center text-[10px] text-[#9aa1b2]">No real order is sent. Educational prototype.</p>
                    </motion.div>
                  )}

                  {stage === 'loading' && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-[500px] flex-col items-center justify-center gap-3 text-sm text-[#6b7285]">
                      <Loader2 className="animate-spin" /> Checking order (simulated)…
                    </motion.div>
                  )}

                  {stage === 'rejected' && reason && mode === 'generic' && (
                    <motion.div key="generic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-5">
                      <div className="mt-24 rounded-lg border border-[#f0c7c7] bg-[#fff1f1] p-3 text-[13px] text-[#a12b2b]">
                        <div className="flex items-start gap-2"><XCircle size={16} className="mt-0.5 shrink-0" />{GENERIC_MSG[reason]}</div>
                      </div>
                      <button onClick={() => { log('generic_ok_clicked'); setStage('ticket'); }} className="mt-4 w-full rounded-xl border border-[#dfe3ec] bg-white py-3 font-semibold">OK</button>
                      <p className="mt-6 text-center text-[11px] leading-relaxed text-[#9aa1b2]">Illustrative “before” message created for comparison. Not copied from any real app.</p>
                    </motion.div>
                  )}

                  {stage === 'rejected' && reason && mode === 'proposed' && (
                    <motion.div key="proposed" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="h-[580px] overflow-y-auto p-5 pb-10">
                      <div className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft"><AlertCircle size={20} className="text-accent" /></span>
                        <div>
                          <div className="text-base font-bold leading-tight">Your order wasn’t placed</div>
                          <div className="text-[11px] text-[#6b7285]">No shares bought · No money deducted</div>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl bg-white p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wide text-[#6b7285]">Why</div>
                        <p className="mt-1 text-[13.5px] leading-relaxed">
                          {reason === 'funds' && <>This order needs <b>{inr(required)}</b>, but you have <b>{inr(funds)}</b> available. You are short by <b>{inr(required - funds)}</b>.</>}
                          {reason === 'band' && <>Your price <b>{inr(price)}</b> is {price > UPPER ? 'above' : 'below'} today’s allowed range for this stock (<b>{inr(LOWER)} – {inr(UPPER)}</b>). Exchanges limit how far a price can move in one day.</>}
                          {reason === 'unknown' && <>We couldn’t confirm the exact reason this time. This can happen because of a temporary system or exchange-side issue. <b>Your order was not placed.</b></>}
                        </p>
                        <button onClick={() => { setShowDetails(!showDetails); log('details_toggled', { open: !showDetails }); }} className="mt-2 flex items-center gap-1 text-[12px] font-semibold text-syn">
                          {showDetails ? 'Hide' : 'Show'} details <ChevronDown size={14} className={showDetails ? 'rotate-180' : ''} />
                        </button>
                        {showDetails && (
                          <div className="mt-2 space-y-1 rounded-lg bg-[#f3f5f9] p-2.5 font-mono text-[11px]">
                            {reason === 'funds' && <>
                              <Row k="Order value" v={`${qty} × ${inr(price)} = ${inr(required)}`} />
                              <Row k="Available" v={inr(funds)} />
                              <Row k="Shortfall" v={inr(required - funds)} />
                              <Row k="Max qty you can buy" v={`${maxQty}`} />
                            </>}
                            {reason === 'band' && <>
                              <Row k="Previous close" v={inr(INSTRUMENT.prevClose)} />
                              <Row k="Band (illustrative)" v={`±${INSTRUMENT.bandPct}%`} />
                              <Row k="Allowed range" v={`${inr(LOWER)} – ${inr(UPPER)}`} />
                              <Row k="Your price" v={inr(price)} />
                            </>}
                            {reason === 'unknown' && <>
                              <Row k="Reference ID" v={refId} />
                              <Row k="Order status" v="Not placed" />
                              <Row k="Time" v={now()} />
                            </>}
                            <div className="pt-1 text-[10px] text-[#9aa1b2]">Illustrative values</div>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 text-[11px] font-bold uppercase tracking-wide text-[#6b7285]">What you can do</div>
                      <div className="mt-2 space-y-2">
                        {reason === 'funds' && <>
                          <Action icon={<SlidersHorizontal size={16} />} primary title={`Change quantity to ${maxQty}`} sub={`Fits your available ${inr(funds)}`}
                            onClick={() => step('reduce_qty', () => { setQty(Math.max(1, maxQty)); setHighlight('qty'); setStage('ticket'); })} disabled={maxQty < 1} />
                          <Action icon={<Wallet size={16} />} title="Add funds" sub="Simulated — adds ₹4,000 demo balance"
                            onClick={() => step('add_funds_sim', () => { setFunds((f) => f + 4000); flash('Simulation: ₹4,000 demo balance added. No real payment happened.'); setStage('ticket'); })} />
                          <Action icon={<BookOpen size={16} />} title="How are funds calculated?" sub="1-minute explainer" onClick={() => step('learn', () => setStage('learn'))} />
                        </>}
                        {reason === 'band' && <>
                          <Action icon={<SlidersHorizontal size={16} />} primary title={`Set price to ${inr(price > UPPER ? UPPER : LOWER)}`} sub="Nearest allowed price · may not fill immediately"
                            onClick={() => step('fix_price', () => { setPrice(price > UPPER ? UPPER : LOWER); setHighlight('price'); setStage('ticket'); })} />
                          <Action icon={<RotateCcw size={16} />} title="Edit price myself" sub="Go back with the price field selected"
                            onClick={() => step('edit_price', () => { setHighlight('price'); setStage('ticket'); })} />
                          <Action icon={<BookOpen size={16} />} title="What is a price band?" sub="1-minute explainer" onClick={() => step('learn', () => setStage('learn'))} />
                        </>}
                        {reason === 'unknown' && <>
                          <Action icon={<ListOrdered size={16} />} primary title="Check order book first" sub="Confirm nothing was placed before retrying"
                            onClick={() => step('check_orderbook', () => { setOrderbookChecked(true); setStage('orderbook'); })} />
                          <Action icon={<RotateCcw size={16} />} title="Try again once" sub={orderbookChecked ? 'Order book checked ✓' : 'Available after checking order book'} disabled={!orderbookChecked}
                            onClick={() => step('retry_once', place)} />
                          <Action icon={<LifeBuoy size={16} />} title="Get help with this reference" sub="Simulated — no request is sent"
                            onClick={() => step('help_sim', () => setStage('help'))} />
                        </>}
                        <Action icon={<XCircle size={16} />} title="Cancel — keep my money" sub="Close without placing an order"
                          onClick={() => step('informed_cancel', () => { flash('Order cancelled. Nothing was placed (simulation).'); setStage('ticket'); })} />
                      </div>
                    </motion.div>
                  )}

                  {stage === 'orderbook' && (
                    <motion.div key="ob" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="p-5">
                      <BackBtn onClick={() => setStage('rejected')} />
                      <div className="mt-3 text-lg font-bold">Order book (simulated)</div>
                      <div className="mt-3 rounded-xl bg-white p-3 text-[13px]">
                        <div className="flex justify-between font-semibold"><span>{INSTRUMENT.symbol} · BUY {qty}</span><span className="text-accent">Rejected</span></div>
                        <div className="mt-1 text-[11px] text-[#6b7285]">Ref {refId} · {inr(price)}</div>
                      </div>
                      <div className="mt-3 rounded-xl border border-safe/30 bg-safe-soft p-3 text-[13px] text-safe">
                        <CheckCircle2 size={16} className="mb-1" />No open or executed orders for this stock. It is safe to try once more without creating a duplicate.
                      </div>
                      <button onClick={() => { log('next_step_clicked', { step: 'retry_from_orderbook' }); place(); }} className="mt-4 w-full rounded-xl bg-safe py-3 font-bold text-white">Try again once</button>
                    </motion.div>
                  )}

                  {stage === 'help' && (
                    <motion.div key="help" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="p-5">
                      <BackBtn onClick={() => setStage('rejected')} />
                      <div className="mt-3 text-lg font-bold">Get help (simulated)</div>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#4a5368]">In a real product, this would pre-fill a help request so you don’t have to explain again:</p>
                      <div className="mt-3 rounded-xl bg-white p-3 font-mono text-[11px] leading-relaxed">
                        Issue: Order rejected, reason unclear<br />Ref: {refId}<br />Stock: {INSTRUMENT.symbol}<br />Qty/Price: {qty} @ {inr(price)}<br />Status: Not placed
                      </div>
                      <button onClick={() => { log('help_request_sim'); flash('Simulation: no support request was sent. This is a demo.'); }} className="mt-4 w-full rounded-xl border-2 border-[#141a26] py-3 font-bold">Send (does nothing — demo)</button>
                    </motion.div>
                  )}

                  {stage === 'learn' && (
                    <motion.div key="learn" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="p-5">
                      <BackBtn onClick={() => setStage('rejected')} />
                      <div className="mt-3 text-lg font-bold">{reason === 'band' ? 'What is a price band?' : 'How are funds checked?'}</div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a5368]">
                        {reason === 'band'
                          ? 'Exchanges set a daily range within which a stock’s price may trade, to limit extreme moves. If you place a limit order outside that range, it can’t be accepted. The range differs by stock and can change. (Simplified; verify with exchange documentation.)'
                          : 'Before an order is sent, the broker checks that you have enough money available for it. For a simple delivery buy, that is roughly quantity × price, plus charges. Other products (like intraday) use different margin rules. (Simplified; verify with the broker’s help centre.)'}
                      </p>
                      <div className="mt-3 rounded-lg bg-hyp-soft p-2 text-[11px] text-hyp">Educational explainer · not investment advice</div>
                    </motion.div>
                  )}

                  {stage === 'accepted' && (
                    <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex h-[520px] flex-col items-center justify-center p-6 text-center">
                      <CheckCircle2 size={52} className="text-safe" />
                      <div className="mt-3 text-lg font-bold">Order accepted (simulated)</div>
                      <div className="mt-1 text-sm text-[#6b7285]">BUY {qty} × {inr(price)} · {INSTRUMENT.symbol}</div>
                      <div className="mt-4 rounded-lg bg-hyp-soft px-3 py-2 text-[11px] text-hyp">Nothing was really placed. Recovery loop complete.</div>
                      <button onClick={() => reset()} className="mt-6 rounded-xl border-2 border-[#141a26] px-5 py-2.5 text-sm font-bold">Restart scenario</button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {toast && (
                    <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} role="status"
                      className="absolute inset-x-4 bottom-4 rounded-xl bg-[#141a26] px-4 py-3 text-[12.5px] text-white shadow-lg">
                      {toast}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <button onClick={() => { reset(); setEvents([]); }} className="no-print mx-auto mt-4 flex items-center gap-2 text-sm font-semibold underline underline-offset-4"><RotateCcw size={14} /> Reset demo</button>
          </div>

          {/* ANNOTATIONS */}
          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-card p-5">
              <div className="mb-2 flex items-center gap-2"><Info size={16} className="text-syn" /><span className="font-semibold">What to notice in this scenario</span><Tag kind="hypothesis" /></div>
              <ScenarioNotes scenario={scenario} mode={mode} />
            </div>
            <div className="rounded-xl border border-ink bg-[#0f1b2e] p-4 text-white">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-hyp-soft"><Activity size={14} /> Analytics events (simulated)</span>
                <span className="font-mono text-[10px] text-white/50">feeds metrics in module 09</span>
              </div>
              <div className="h-56 overflow-y-auto font-mono text-[11px] leading-relaxed">
                {events.length === 0 && <div className="text-white/40">Interact with the phone to see the events a product team would track…</div>}
                {events.map((e, i) => (
                  <div key={i} className="border-b border-white/5 py-1"><span className="text-white/40">{e.t}</span> <span className="text-[#7fd1c1]">{e.name}</span> <span className="text-white/60">{e.props}</span></div>
                ))}
              </div>
            </div>
            <Steps title="Try this walkthrough" items={[
              'Pick “Insufficient funds”, keep “Proposed”, press Place order. Read the reason and details.',
              'Tap “Change quantity to 12”. Notice the ticket highlights the field you need. Place again → accepted.',
              'Switch to “Generic (before)” and repeat. Ask yourself: would a first-time investor know what to do?',
              'Try “Unknown reason”. See how retry is locked until you check the order book — this prevents accidental duplicate orders.',
              'Watch the event log. Each click is something we could measure (see module 09).',
            ]} />
          </div>
        </div>
      </Section>

      <Section title="Copy: before vs after" kicker="UX writing">
        <Table
          head={['Scenario', 'Generic (illustrative)', 'Proposed copy']}
          rows={[
            ['Insufficient funds', <code className="text-xs">ERR_RMS_104: Margin shortfall</code>, 'Your order wasn’t placed. It needs ₹10,200 but you have ₹6,250 available. Change quantity to 12, add funds, or cancel.'],
            ['Price outside range', <code className="text-xs">PRC_LMT_EXCD</code>, 'Your price ₹580 is above today’s allowed range (₹450–₹550). Set price to ₹550 or edit it yourself.'],
            ['Unknown reason', <code className="text-xs">Code 9X-UNMAPPED</code>, 'We couldn’t confirm the exact reason. Your order was not placed. Check your order book before trying once more, or get help with reference DEMO-XXXX.'],
          ]}
        />
        <Callout tone="safe" title="Safety rules for next-step suggestions">
          <ul className="list-disc pl-5">
            <li>Never suggest switching to a riskier product (for example, from delivery to leveraged intraday) to “fix” a funds problem.</li>
            <li>Never auto-resubmit. The customer always reviews and confirms.</li>
            <li>Always include a neutral “Cancel — keep my money” option.</li>
            <li>Explain, don’t advise: say what the rule is, not whether to buy.</li>
          </ul>
        </Callout>
      </Section>

      <Section title="Low-fidelity wireframe structure" kicker="Information hierarchy">
        <div className="grid gap-3 md:grid-cols-4">
          {[
            ['1. Status', 'Icon + “Your order wasn’t placed” + reassurance line'],
            ['2. Reason', 'One sentence with the key numbers; details expandable'],
            ['3. Actions', 'One primary fix, one alternative, one learn link'],
            ['4. Exit', 'Neutral cancel option, equal tap size'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border-2 border-dashed border-ink/40 bg-card p-4">
              <div className="font-mono text-xs font-bold text-accent">{t}</div>
              <div className="mt-2 text-sm text-ink-2">{d}</div>
            </div>
          ))}
        </div>
        <Steps title="How to build your own version in Figma (beginner)" items={[
          'Create a frame of 360 × 800 (Android small) and add an 8px layout grid.',
          'Draw four stacked boxes for Status, Reason, Actions, Exit — grey boxes only, no colours yet.',
          'Write real copy in each box (never “lorem ipsum”) — copy is the design here.',
          'Duplicate the frame three times, one per scenario, and adapt the copy and actions.',
          'Link buttons with Figma’s Prototype tab so you can click through, then test with 3 friends and note where they hesitate.',
        ]} />
      </Section>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between gap-2"><span className="text-[#6b7285]">{k}</span><span className="text-right font-semibold">{v}</span></div>;
}

function BackBtn({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center gap-1 text-[13px] font-semibold text-syn"><ArrowLeft size={14} /> Back</button>;
}

function Action({ icon, title, sub, onClick, primary, disabled }: { icon: ReactNode; title: string; sub: string; onClick: () => void; primary?: boolean; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${primary ? 'border-safe bg-safe text-white' : 'border-[#dfe3ec] bg-white hover:border-[#141a26]'}`}>
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${primary ? 'bg-white/20' : 'bg-[#f0f2f7]'}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block text-[13.5px] font-bold leading-tight">{title}</span>
        <span className={`block text-[11px] ${primary ? 'text-white/85' : 'text-[#6b7285]'}`}>{sub}</span>
      </span>
    </button>
  );
}

function ScenarioNotes({ scenario, mode }: { scenario: Scenario; mode: Mode }) {
  const notes: Record<Scenario, string[]> = {
    funds: [
      'Customer thought (hypothesis): “I have money in my account — why was it rejected?” Many beginners may not know the difference between total balance and available funds.',
      'The fix is calculated for them (max quantity), so they don’t have to do maths under stress.',
      '“Add funds” is offered but not pushed; reducing quantity is the primary option because it requires no new money.',
    ],
    band: [
      'Customer thought (hypothesis): “Is the app broken?” Price bands are an exchange rule many new investors may never have heard of.',
      'Showing the allowed range turns an invisible rule into a visible one.',
      'We warn that a price at the band edge may not fill immediately — honest expectations build trust.',
    ],
    unknown: [
      'Customer thought (hypothesis): “Did it go through or not? Should I press again?” Repeated taps could create duplicate orders once the issue clears.',
      'We say clearly: not placed. Then we guide to the order book before allowing one retry.',
      'The help option carries a reference ID, so the customer never has to retype details. This could reduce support handling time (to be measured).',
    ],
  };
  return (
    <div className="space-y-2">
      {mode === 'generic' && <p className="rounded-lg bg-accent-soft p-2 text-sm text-accent">You are viewing the generic style. Notice there is only an “OK” button and no guidance.</p>}
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2">
        {notes[scenario].map((n) => <li key={n}>{n}</li>)}
      </ul>
    </div>
  );
}
