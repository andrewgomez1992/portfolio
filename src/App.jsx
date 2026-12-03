import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Terminal from "./Terminal.jsx";
import Plain from "./Plain.jsx";
import AgentBay from "./Agents.jsx";
import { AboutPanel, ContactPanel } from "./Panels.jsx";
import { NODES, SECTIONS, PROFILE } from "./content.js";
import { toggleTheme, useTheme } from "./theme.js";

// Three.js is only fetched when the 3D world is shown, so the plain site stays light.
const World = lazy(() => import("./World.jsx"));

// If the World chunk fails to load (offline, stale deploy) or the scene throws,
// hand control back to the plain site instead of leaving a blank stage.
class WorldBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const WORLD_NODES = [...NODES, ...SECTIONS.filter((s) => s.inScene !== false)];
const PANELS = ["agents", "about", "contact"];
const zoomBy = (factor) =>
  window.dispatchEvent(new CustomEvent("world-zoom", { detail: { factor } }));

function canWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}

function fromHash() {
  const h = (window.location.hash || "").replace("#", "");
  const node = NODES.find((n) => n.id === h || n.cmd === h);
  return {
    panel: PANELS.includes(h) ? h : null,
    node: node ? node.id : null,
  };
}

export default function App() {
  const theme = useTheme();
  const [webgl] = useState(canWebGL);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = fromHash();
  const [mode, setMode] = useState(!webgl || reduced ? "plain" : "world");
  const [activeId, setActive] = useState(start.node);
  const [panel, setPanel] = useState(start.panel);
  const [demo, setDemo] = useState(null);
  const [hint, setHint] = useState(true);
  const active = NODES.find((n) => n.id === activeId);
  const idx = NODES.findIndex((n) => n.id === activeId);

  const step = useCallback((d) => {
    setActive((cur) => {
      const i = NODES.findIndex((n) => n.id === cur);
      return NODES[(i + d + NODES.length) % NODES.length].id;
    });
  }, []);

  const pick = useCallback((id) => {
    const sec = SECTIONS.find((s) => s.id === id);
    if (sec) {
      setActive(null);
      setPanel(sec.panel);
    } else {
      setActive(id);
    }
  }, []);

  // shareable deep links: #trail, #agents, #about, #contact, #plain
  useEffect(() => {
    const h = mode === "plain" ? "plain" : panel || activeId || "";
    try {
      window.history.replaceState(
        null,
        "",
        h ? `#${h}` : window.location.pathname
      );
    } catch (e) {
      /* sandboxed preview: ignore */
    }
  }, [mode, panel, activeId]);

  // hide the first-visit hint after the first interaction (or a while)
  useEffect(() => {
    if (activeId || panel) setHint(false);
    const t = setTimeout(() => setHint(false), 14000);
    return () => clearTimeout(t);
  }, [activeId, panel]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName);
      if (e.key === "Escape") {
        setDemo(null);
        if (panel) setPanel(null);
        else setActive(null);
      } else if (!typing && mode === "world" && !panel && !demo) {
        if (e.key === "/") {
          e.preventDefault();
          window.dispatchEvent(new Event("focus-terminal"));
        } else if (e.key === "ArrowRight") step(1);
        else if (e.key === "ArrowLeft") step(-1);
        else if (e.key === "+" || e.key === "=") zoomBy(0.85);
        else if (e.key === "-" || e.key === "_") zoomBy(1.18);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, demo, mode, step]);

  // mobile chip strip: keep the active chip centred in view
  const strip = useRef(null);
  useEffect(() => {
    const bar = strip.current;
    const chip = bar?.querySelector(".strip-chip.on");
    if (!bar || !chip) return;
    const left = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
    bar.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, [activeId, panel, reduced]);

  // swipe left/right on the open card to browse; ignore mostly-vertical drags so the card still scrolls
  const swipe = useRef(null);
  const onSwipeStart = (e) => {
    const t = e.touches[0];
    swipe.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
  };
  const onSwipeEnd = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s[0];
    const dy = t.clientY - s[1];
    if (Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
      step(dx < 0 ? 1 : -1);
  };

  if (mode === "plain") {
    return <Plain canWorld={webgl} goWorld={() => setMode("world")} />;
  }

  const openPanel = (name) => {
    setActive(null);
    setPanel(name);
  };

  return (
    <div className={active || panel ? "stage has-open" : "stage"}>
      <WorldBoundary onFail={() => setMode("plain")}>
        <Suspense fallback={null}>
          <World
            nodes={WORLD_NODES}
            activeId={activeId}
            onPick={pick}
            onFail={() => setMode("plain")}
          />
        </Suspense>
      </WorldBoundary>

      <header className="topbar">
        <span className="brand">
          andrew<span className="g">.</span>gomez
        </span>
        <nav className="nav" aria-label="Main">
          <button
            className={!panel ? "on" : ""}
            onClick={() => {
              setPanel(null);
              setActive(null);
            }}
          >
            Projects
          </button>
          <button
            className={panel === "agents" ? "sec on" : "sec"}
            onClick={() => openPanel("agents")}
          >
            AI agents
          </button>
          <button
            className={panel === "about" ? "sec on" : "sec"}
            onClick={() => openPanel("about")}
          >
            About
          </button>
          <button
            className={panel === "contact" ? "sec on" : "sec"}
            onClick={() => openPanel("contact")}
          >
            Contact
          </button>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
            Résumé ↗
          </a>
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch color theme, currently ${theme.name}`}
          >
            ◐<span className="theme-name"> {theme.name}</span>
          </button>
        </nav>
      </header>

      <div className="hero">
        <div className="eyebrow">// full stack engineer</div>
        <h1>{PROFILE.headline}</h1>
        <p>{PROFILE.sub}</p>
        <button
          className="cta"
          aria-label="How I build with AI"
          onClick={() => openPanel("agents")}
        >
          <span className="cta-full">How I build with AI →</span>
          <span className="cta-short" aria-hidden="true">
            ✦ AI agents
          </span>
        </button>
      </div>

      {hint && !panel && (
        <div className="hint" role="status">
          Click a shape · scroll to zoom · <b>[ brackets ]</b> open sections ·{" "}
          <kbd>/</kbd> to type · <kbd>←</kbd> <kbd>→</kbd> to browse
        </div>
      )}

      <div className="dock">
        <nav
          className="strip"
          ref={strip}
          aria-label="Jump to a project or section"
        >
          {[...NODES, ...SECTIONS].map((n) => {
            const on = n.section ? panel === n.panel : activeId === n.id;
            return (
              <button
                key={n.id}
                className={on ? "strip-chip on" : "strip-chip"}
                aria-current={on ? "true" : undefined}
                onClick={() => pick(n.id)}
              >
                {n.chip}
              </button>
            );
          })}
        </nav>
        <Terminal
          activeId={activeId}
          setActive={setActive}
          openDemo={setDemo}
          openAgents={() => openPanel("agents")}
          openPanel={openPanel}
        />
        {active && (
          <aside
            className="card"
            aria-label={`${active.label} details`}
            onTouchStart={onSwipeStart}
            onTouchEnd={onSwipeEnd}
          >
            <div className="card-top">
              <h2>{active.label}</h2>
              <button
                className="x"
                onClick={() => setActive(null)}
                aria-label="Close project"
              >
                ×
              </button>
            </div>
            <div className="tagline">{active.tagline}</div>
            <p>{active.description}</p>
            <div className="tags">
              {active.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="actions">
              {active.demo && (
                <button
                  className="btn primary"
                  onClick={() => setDemo(active.demo)}
                >
                  Launch demo
                </button>
              )}
              {active.links.map(([l, h]) => (
                <a
                  key={l}
                  className="btn"
                  href={h}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l} ↗
                </a>
              ))}
            </div>
            <div className="pager">
              <button onClick={() => step(-1)} aria-label="Previous project">
                ← prev
              </button>
              <span>
                {idx + 1} / {NODES.length}
              </span>
              <button onClick={() => step(1)} aria-label="Next project">
                next →
              </button>
            </div>
          </aside>
        )}
      </div>

      {panel === "agents" && <AgentBay onClose={() => setPanel(null)} />}
      {panel === "about" && <AboutPanel onClose={() => setPanel(null)} />}
      {panel === "contact" && <ContactPanel onClose={() => setPanel(null)} />}

      {demo && (
        <div className="demo" role="dialog" aria-label="Live demo">
          <div className="demo-bar">
            <span>{demo}</span>
            <span>
              <a href={demo} target="_blank" rel="noopener noreferrer">
                open in new tab ↗
              </a>
              <button onClick={() => setDemo(null)}>close (esc)</button>
            </span>
          </div>
          <iframe src={demo} title="Live demo" />
        </div>
      )}
    </div>
  );
}
