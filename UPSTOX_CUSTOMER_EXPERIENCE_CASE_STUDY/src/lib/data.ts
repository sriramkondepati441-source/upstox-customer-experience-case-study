// SYNTHETIC DATA GENERATOR — every number produced here is invented for teaching.
// It does not represent Upstox or any real company, customer or market.

export type Row = {
  event_id: string;
  user_id: string;
  event_date: string;
  reason: 'insufficient_funds' | 'price_out_of_range' | 'unknown' | 'outside_market_hours' | 'quantity_limit';
  tenure: 'new' | 'mid' | 'experienced';
  variant: 'control' | 'treatment';
  recovered_15m: 0 | 1;
  informed_cancel: 0 | 1;
  rapid_retries: number;
  support_contact_24h: 0 | 1;
  seconds_to_recover: number | null;
};

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T,>(r: number, items: [T, number][]): T => {
  let acc = 0;
  for (const [v, w] of items) { acc += w; if (r < acc) return v; }
  return items[items.length - 1][0];
};

export const REASONS: Row['reason'][] = ['insufficient_funds', 'price_out_of_range', 'unknown', 'outside_market_hours', 'quantity_limit'];
export const REASON_LABEL: Record<Row['reason'], string> = {
  insufficient_funds: 'Insufficient funds',
  price_out_of_range: 'Price out of range',
  unknown: 'Unknown',
  outside_market_hours: 'Outside market hours',
  quantity_limit: 'Quantity limit',
};

export function generate(n = 3000, seed = 42): Row[] {
  const rnd = mulberry32(seed);
  const base: Record<Row['reason'], number> = { insufficient_funds: 0.38, price_out_of_range: 0.45, unknown: 0.3, outside_market_hours: 0.2, quantity_limit: 0.4 };
  const inScope = new Set(['insufficient_funds', 'price_out_of_range', 'unknown']);
  const rows: Row[] = [];
  for (let i = 0; i < n; i++) {
    const reason = pick(rnd(), [['insufficient_funds', 0.44], ['price_out_of_range', 0.21], ['unknown', 0.11], ['outside_market_hours', 0.14], ['quantity_limit', 0.1]] as [Row['reason'], number][]);
    const tenure = pick(rnd(), [['new', 0.36], ['mid', 0.34], ['experienced', 0.3]] as [Row['tenure'], number][]);
    const variant: Row['variant'] = rnd() < 0.5 ? 'control' : 'treatment';
    const tAdj = tenure === 'new' ? -0.09 : tenure === 'experienced' ? 0.08 : 0;
    const uplift = variant === 'treatment' ? (inScope.has(reason) ? 0.12 : 0.02) : 0;
    const pRec = Math.min(0.95, Math.max(0.03, base[reason] + tAdj + uplift));
    const recovered = rnd() < pRec ? 1 : 0;
    const informed = !recovered && rnd() < (variant === 'treatment' ? 0.34 : 0.06) ? 1 : 0;
    const retryMean = (reason === 'unknown' ? 1.4 : 0.6) * (variant === 'treatment' && inScope.has(reason) ? 0.45 : 1) * (tenure === 'new' ? 1.3 : 1);
    let retries = 0; let L = Math.exp(-retryMean); let p = 1;
    do { retries++; p *= rnd(); } while (p > L);
    retries -= 1;
    const pSup = (reason === 'unknown' ? 0.19 : 0.07) * (tenure === 'new' ? 1.35 : tenure === 'experienced' ? 0.7 : 1) * (variant === 'treatment' && inScope.has(reason) ? 0.62 : 1);
    const support = rnd() < pSup ? 1 : 0;
    const secs = recovered ? Math.round(Math.exp(Math.log(variant === 'treatment' ? 70 : 140) + (rnd() - 0.5) * 1.4)) : null;
    const day = Math.floor(rnd() * 28);
    const d = new Date(Date.UTC(2026, 9, 1 + day));
    rows.push({
      event_id: 'E' + String(i + 1).padStart(5, '0'),
      user_id: 'U' + String(Math.floor(rnd() * 1400) + 1).padStart(4, '0'),
      event_date: d.toISOString().slice(0, 10),
      reason, tenure, variant,
      recovered_15m: recovered as 0 | 1,
      informed_cancel: informed as 0 | 1,
      rapid_retries: retries,
      support_contact_24h: support as 0 | 1,
      seconds_to_recover: secs,
    });
  }
  return rows;
}

export function toCSV(rows: Row[]) {
  const head = Object.keys(rows[0]) as (keyof Row)[];
  return [head.join(','), ...rows.map((r) => head.map((h) => r[h] ?? '').join(','))].join('\n');
}

export const rate = (rows: Row[], f: (r: Row) => number) => (rows.length ? rows.reduce((a, r) => a + f(r), 0) / rows.length : 0);

export function twoPropTest(x1: number, n1: number, x2: number, n2: number) {
  const p1 = x1 / n1, p2 = x2 / n2;
  const diff = p2 - p1;
  const se = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2);
  const pPool = (x1 + x2) / (n1 + n2);
  const sePool = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
  const z = diff / sePool;
  return { p1, p2, diff, lo: diff - 1.96 * se, hi: diff + 1.96 * se, z };
}

export const median = (xs: number[]) => { if (!xs.length) return 0; const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

export const DATA = generate();
