import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PageHeader, Section, Concept, Steps, Table, Code, Tag, Callout } from '../components/ui';

type R = 'funds' | 'band' | 'unknown';
type L = 'English' | 'हिन्दी (Hindi)' | 'தமிழ் (Tamil)';

const COPY: Record<L, Record<R, string>> = {
  English: {
    funds: 'Your order wasn’t placed. This order needs ₹10,200, but you have ₹6,250 available. You can change the quantity to 12 or add funds. No money was deducted.',
    band: 'Your order wasn’t placed. Your price ₹580 is above today’s allowed range (₹450 – ₹550). Please choose a price within the range. No money was deducted.',
    unknown: 'Your order wasn’t placed. We couldn’t confirm the exact reason. Please check your order book before trying again. Reference ID: DEMO-7K2Q.',
  },
  'हिन्दी (Hindi)': {
    funds: 'आपका ऑर्डर नहीं लगा। इस ऑर्डर के लिए ₹10,200 चाहिए, लेकिन आपके पास ₹6,250 उपलब्ध हैं। आप मात्रा घटाकर 12 कर सकते हैं या फंड जोड़ सकते हैं। कोई पैसा नहीं कटा है।',
    band: 'आपका ऑर्डर नहीं लगा। आपकी कीमत ₹580 आज की अनुमत सीमा (₹450 – ₹550) से ऊपर है। कृपया सीमा के भीतर कीमत चुनें। कोई पैसा नहीं कटा है।',
    unknown: 'आपका ऑर्डर नहीं लगा। हम इसका सही कारण पुष्टि नहीं कर पाए। दोबारा कोशिश करने से पहले अपनी ऑर्डर बुक देखें। संदर्भ आईडी: DEMO-7K2Q।',
  },
  'தமிழ் (Tamil)': {
    funds: 'உங்கள் ஆர்டர் செய்யப்படவில்லை. இந்த ஆர்டருக்கு ₹10,200 தேவை, ஆனால் உங்களிடம் ₹6,250 மட்டுமே உள்ளது. அளவை 12 ஆகக் குறைக்கலாம் அல்லது நிதி சேர்க்கலாம். பணம் எதுவும் கழிக்கப்படவில்லை.',
    band: 'உங்கள் ஆர்டர் செய்யப்படவில்லை. நீங்கள் உள்ளிட்ட விலை ₹580, இன்றைய அனுமதிக்கப்பட்ட வரம்பை (₹450 – ₹550) விட அதிகம். வரம்பிற்குள் ஒரு விலையைத் தேர்ந்தெடுக்கவும். பணம் எதுவும் கழிக்கப்படவில்லை.',
    unknown: 'உங்கள் ஆர்டர் செய்யப்படவில்லை. சரியான காரணத்தை எங்களால் உறுதிப்படுத்த முடியவில்லை. மீண்டும் முயற்சிக்கும் முன் உங்கள் ஆர்டர் புத்தகத்தைச் சரிபார்க்கவும். குறிப்பு எண்: DEMO-7K2Q.',
  },
};

const DETAIL: Record<R, string> = {
  funds: 'Why this happens: before an order is sent, the broker checks that enough money is available for it. For a delivery buy, that’s roughly quantity × price plus charges. Money already used for other open orders isn’t counted as available.',
  band: 'Why this happens: exchanges set a daily price range for many stocks to limit extreme moves in a single day. Orders priced outside that range can’t be accepted. The range differs by stock.',
  unknown: 'Why this happens: sometimes a system or exchange-side issue returns a reason we can’t translate precisely. Checking the order book first ensures you don’t accidentally place the same order twice.',
};

export default function AIPage() {
  const [r, setR] = useState<R>('funds');
  const [lang, setLang] = useState<L>('English');
  const [detailed, setDetailed] = useState(false);
  const [gen, setGen] = useState(0);

  return (
    <div>
      <PageHeader
        num="12"
        title="AI-Assisted Opportunities"
        tags={['hypothesis', 'illustrative']}
        intro={<>Where could AI genuinely help customers after a rejection — and where would it be risky? In fintech, the rule is: <strong>facts come from systems, AI only helps with language and patterns</strong>, always behind guardrails.</>}
      />

      <Section title="AI in simple words" kicker="Concept">
        <Concept title="Large language models (LLMs) and their limits" example="If you ask an LLM ‘Why was my order rejected?’ without data, it may invent a plausible but wrong reason (a ‘hallucination’). In finance, a confident wrong answer is worse than no answer.">
          An LLM predicts helpful-sounding text. It’s great at rephrasing, translating and summarising, but it doesn’t <em>know</em> your account. So we give it only verified structured facts (category, numbers) and ask it to explain them simply — never to decide or advise.
        </Concept>
      </Section>

      <Section title="Opportunity map" kicker="Value vs risk">
        <Table head={['Opportunity', 'Who it helps', 'Value', 'Risk', 'Phase']} rows={[
          ['Plain-language & multilingual explanation from structured reason data', 'Customers', 'High', 'Medium — must stay factual', 'Next (templates first)'],
          ['Support agent assist: summarise rejection context + suggest help article', 'Support agents', 'High', 'Low — human in the loop', 'Later'],
          ['Cluster “unknown” rejections & support notes to discover new codes to map', 'Product / engineering', 'Medium', 'Low — internal only', 'Later'],
          ['Detect rising rejection spikes (anomaly detection)', 'Ops', 'Medium', 'Low', 'Later'],
          ['Free-form chatbot giving trading suggestions after rejection', '—', '—', 'Very high — advice & hallucination', 'Do not build'],
        ]} />
      </Section>

      <Section title="Demo: constrained explanation generator" kicker="Interactive · template-based simulation">
        <Callout tone="warn" title="No real AI call happens here">This demo uses pre-written templates to show what a constrained AI output should look like. Hindi and Tamil text is an illustrative translation that would need native-speaker and compliance review.</Callout>
        <div className="grid gap-5 rounded-2xl border-2 border-ink bg-card p-5 md:grid-cols-[260px_1fr]">
          <div className="space-y-4">
            <div>
              <div className="mb-1 text-xs font-semibold text-muted">Structured input (from system)</div>
              {(['funds', 'band', 'unknown'] as R[]).map((x) => (
                <button key={x} onClick={() => setR(x)} className={`mb-1.5 block w-full rounded-lg border px-3 py-2 text-left text-sm ${r === x ? 'border-ink bg-ink text-paper' : 'border-line'}`}>
                  {x === 'funds' ? 'INSUFFICIENT_FUNDS' : x === 'band' ? 'PRICE_OUT_OF_RANGE' : 'UNKNOWN'}
                </button>
              ))}
            </div>
            <label className="block text-xs font-semibold text-muted">Language
              <select value={lang} onChange={(e) => setLang(e.target.value as L)} className="mt-1 w-full rounded-lg border border-line bg-paper p-2 text-sm text-ink">
                {(Object.keys(COPY) as L[]).map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={detailed} onChange={(e) => setDetailed(e.target.checked)} /> Add “why this happens” (English)</label>
            <button onClick={() => setGen((g) => g + 1)} className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-2.5 font-semibold text-white"><Sparkles size={16} /> Generate</button>
          </div>
          <div key={`${r}${lang}${detailed}${gen}`} className="slide-enter">
            <div className="mb-2 text-xs font-semibold text-muted">Output shown to customer</div>
            <div className="rounded-xl bg-paper p-5 text-lg leading-relaxed">{COPY[lang][r]}</div>
            {detailed && <div className="mt-3 rounded-xl border border-line p-4 text-sm leading-relaxed text-ink-2">{DETAIL[r]}</div>}
            <div className="mt-3 flex flex-wrap gap-2"><Tag kind="illustrative" /><span className="rounded-full bg-safe-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-safe">Numbers from system · not generated</span></div>
          </div>
        </div>
      </Section>

      <Section title="Guardrails" kicker="Responsible AI">
        <ul>
          <li><strong>Facts locked:</strong> numbers, categories and actions come from the reason mapper; the model may not change them. Validate output contains the exact numbers.</li>
          <li><strong>No advice:</strong> block words like “should buy”, “good time”, “recommend”; refuse investment questions and link to help.</li>
          <li><strong>Pre-approved first:</strong> start with human-written templates; use AI to draft translations that humans approve, before any live generation.</li>
          <li><strong>Privacy:</strong> never send personal identifiers to an external model.</li>
          <li><strong>Fallback:</strong> if validation fails, show the standard template.</li>
        </ul>
        <Code lang="text · example constrained prompt" code={`SYSTEM: You rewrite order-rejection explanations for retail investors.
Rules:
- Use ONLY the facts in INPUT. Do not add reasons, numbers or advice.
- Max 3 short sentences, reading level: simple. Language: {lang}.
- Always state that the order was not placed and no money was deducted
  (unless INPUT says otherwise).
- Never say whether the customer should buy or sell.

INPUT (JSON): {"category":"PRICE_OUT_OF_RANGE","entered":580,"lower":450,"upper":550}

OUTPUT:`} />
      </Section>

      <Section title="Mini AI project: cluster unknown rejections" kicker="Uses your Python + AI skills">
        <p>Using synthetic support notes, group similar “unknown” complaints to find patterns worth mapping to new categories.</p>
        <Code lang="python · scikit-learn (synthetic notes)" code={`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans

# SYNTHETIC support notes — written for practice, not real tickets
notes = [
    "order rejected says code 9x, no idea why", "rejected right at market open",
    "tried to buy at open and got rejected", "rejection after app update unclear message",
    "code 9x again on sell order", "rejected during opening minutes",
    "message unclear after updating app", "sell order rejected strange code",
]

X = TfidfVectorizer(stop_words="english").fit_transform(notes)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)

for c in range(3):
    print(f"Cluster {c}:", [n for n, l in zip(notes, km.labels_) if l == c])
# Possible themes: 'market-open timing', 'specific code 9x', 'post-update messaging'
# -> each becomes a question for engineering, NOT a conclusion.`} />
        <Steps items={[
          'Open Google Colab and paste the code. scikit-learn is pre-installed.',
          'Add 10 more synthetic notes of your own and re-run. Do clusters change?',
          'Name each cluster as a hypothesis (e.g. “Unknown rejections may spike at market open”).',
          'Write how you’d verify each with real (internal) data.',
        ]} />
      </Section>
    </div>
  );
}
