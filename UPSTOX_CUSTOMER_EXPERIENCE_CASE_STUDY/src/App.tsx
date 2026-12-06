import { useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert } from 'lucide-react';
import { MODULES } from './lib/modules';
import { PageNav } from './components/ui';
import Home from './pages/Home';
import Discovery from './pages/Discovery';
import Research from './pages/Research';
import Competitors from './pages/Competitors';
import Personas from './pages/Personas';
import Journey from './pages/Journey';
import PRD from './pages/PRD';
import Prototype from './pages/Prototype';
import DataPage from './pages/Data';
import Metrics from './pages/Metrics';
import Roadmap from './pages/Roadmap';
import Feasibility from './pages/Feasibility';
import AIPage from './pages/AI';
import Presentation from './pages/Presentation';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Sidebar({ onNav }: { onNav?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5">
      {MODULES.map((m) => (
        <NavLink
          key={m.path}
          to={m.path}
          end
          onClick={onNav}
          className={({ isActive }) =>
            `group flex items-baseline gap-3 rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-ink text-paper' : 'text-ink-2 hover:bg-paper-2'}`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`font-mono text-[11px] ${isActive ? 'text-hyp-soft' : 'text-muted'}`}>{m.num}</span>
              <span className="font-medium leading-snug">{m.short}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isDeck = pathname === '/presentation';
  return (
    <div className="min-h-screen">
      <div className="no-print relative z-40 border-b border-ink bg-accent text-white">
        <div className="flex items-center gap-2 px-4 py-1.5 text-[12.5px] font-medium">
          <ShieldAlert size={15} className="shrink-0" />
          <span><strong>Independent educational concept.</strong> Not affiliated with, endorsed by or connected to Upstox. No real trading, payments or support requests occur. All data, personas and results are synthetic or illustrative unless stated.</span>
        </div>
      </div>

      <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <span className="font-display text-lg font-bold">Rejected-Order Recovery</span>
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-lg border border-ink p-2"><Menu size={18} /></button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-72 overflow-y-auto bg-paper p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold">Modules</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-lg border border-ink p-1.5"><X size={16} /></button>
            </div>
            <Sidebar onNav={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-[1400px]">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-line px-4 py-6 lg:block">
          <div className="mb-6 px-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Independent PM case study</div>
            <div className="mt-1 font-display text-xl font-extrabold leading-tight">Upstox Customer Experience Improvement</div>
            <div className="mt-1 text-xs text-muted">Rejected-order recovery · educational concept</div>
          </div>
          <Sidebar />
          <div className="mt-6 rounded-lg border border-dashed border-line p-3 text-[11.5px] leading-relaxed text-muted">
            Built by a 2nd-year B.Tech student (Kalasalingam University) as a learning portfolio. Brand names are used only to describe the context of the study.
          </div>
        </aside>
        <main className={`min-w-0 flex-1 px-5 py-10 md:px-10 ${isDeck ? '' : 'max-w-5xl'}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/discovery" element={<Discovery />} />
            <Route path="/research" element={<Research />} />
            <Route path="/competitors" element={<Competitors />} />
            <Route path="/personas" element={<Personas />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/prd" element={<PRD />} />
            <Route path="/prototype" element={<Prototype />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/metrics" element={<Metrics />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/feasibility" element={<Feasibility />} />
            <Route path="/ai" element={<AIPage />} />
            <Route path="/presentation" element={<Presentation />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <PageNav />
          <footer className="mt-10 pb-6 text-center text-xs text-muted">
            Educational portfolio project · Not financial advice · Not affiliated with Upstox or any broker · Verify market rules with official exchange, SEBI and broker documentation.
          </footer>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      <Shell />
    </HashRouter>
  );
}
