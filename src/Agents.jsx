import { useEffect, useRef, useState } from "react";
import { AGENTS } from "./content.js";
import { useTheme } from "./theme.js";

const MODELS = [["fast", "Fast"], ["balanced", "Balanced"], ["deep", "Deep"]];
const PERMS = [
  ["plan", "Plan only", "Reads and proposes. Never changes anything."],
  ["ask", "Ask first", "Proposes each edit and waits for my OK."],
  ["auto", "Auto-accept edits", "Edits inside the repo. I review the diff after."],
];
const TOOLS = [["read", "Read files"], ["search", "Search code"], ["edit", "Edit files"], ["bash", "Run shell"], ["web", "Browse web"]];
const RULES = [
  ["plan", "Plan before editing"],
  ["small", "Small diffs only"],
  ["tests", "Run tests before done"],
  ["secrets", "Never touch secrets"],
];
const TASK = "Add retry with backoff to the failing webhook handler";

export function Bot({ id }) {
  const T = useTheme();
  const g = T.g;
  const dark = T.dark;
  const common = { fill: dark, stroke: g, strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" };
  const eye = { fill: g, className: "bot-eye" };
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true" className="bot-svg">
      <ellipse cx="60" cy="110" rx="26" ry="4" fill={T.mid} />
      {id === "scout" && (
        <g>
          <line x1="60" y1="14" x2="60" y2="28" stroke={g} strokeWidth="2.5" />
          <circle cx="60" cy="12" r="4" fill={g} />
          <path d="M40 98 L46 76 H74 L80 98 Z" {...common} />
          <circle cx="60" cy="52" r="28" {...common} />
          <rect x="38" y="44" width="44" height="18" rx="9" fill={T.mid} stroke={g} strokeWidth="2" />
          <circle cx="51" cy="53" r="4" {...eye} />
          <circle cx="69" cy="53" r="4" {...eye} />
        </g>
      )}
      {id === "builder" && (
        <g>
          <rect x="36" y="74" width="48" height="26" rx="5" {...common} />
          <circle cx="60" cy="87" r="6" fill="none" stroke={g} strokeWidth="2.5" strokeDasharray="3 2.4" />
          <rect x="32" y="26" width="56" height="46" rx="8" {...common} />
          <rect x="26" y="40" width="6" height="16" rx="2" fill={g} />
          <rect x="88" y="40" width="6" height="16" rx="2" fill={g} />
          <rect x="43" y="42" width="11" height="11" rx="2" {...eye} />
          <rect x="66" y="42" width="11" height="11" rx="2" {...eye} />
          <path d="M48 62 H72" stroke={g} strokeWidth="2.5" />
        </g>
      )}
      {id === "reviewer" && (
        <g>
          <path d="M42 98 L46 78 H74 L78 98 Z" {...common} />
          <rect x="24" y="30" width="72" height="44" rx="14" {...common} />
          <circle cx="60" cy="52" r="15" fill={T.mid} stroke={g} strokeWidth="2.5" />
          <circle cx="60" cy="52" r="7" {...eye} />
          <path d="M20 46 v12 M100 46 v12" stroke={g} strokeWidth="4" />
          <path d="M70 66 l10 10" stroke={g} strokeWidth="3" />
        </g>
      )}
      {id === "tutor" && (
        <g>
          <path d="M42 98 L46 78 H74 L78 98 Z" {...common} />
          <rect x="30" y="38" width="60" height="38" rx="12" {...common} />
          <path d="M60 14 L94 28 L60 42 L26 28 Z" fill={g} />
          <path d="M94 28 v14" stroke={g} strokeWidth="2.5" />
          <circle cx="94" cy="45" r="3.5" fill={g} />
          <circle cx="48" cy="58" r="5" {...eye} />
          <circle cx="72" cy="58" r="5" {...eye} />
          <path d="M52 67 Q60 72 68 67" fill="none" stroke={g} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {id === "ops" && (
        <g>
          <path d="M60 6 L72 28 H48 Z" fill={g} />
          <path d="M44 96 L48 78 H72 L76 96 Z" {...common} />
          <rect x="40" y="26" width="40" height="52" rx="20" {...common} />
          <circle cx="52" cy="48" r="4.5" {...eye} />
          <circle cx="68" cy="48" r="4.5" {...eye} />
          <path d="M52 62 H68" stroke={g} strokeWidth="2.5" />
          <path d="M52 100 v8 M68 100 v8" stroke={g} strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

function buildRun(cfg) {
  const L = [];
  const r = cfg.rules;
  const t = cfg.tools;
  L.push({ t: `task: ${TASK}`, c: "dim" });
  if (r.plan || cfg.perm === "plan") L.push({ t: "▸ plan: locate handler, add backoff, cover with a test" });
  if (t.search) L.push({ t: "▸ search: found src/webhooks/handler.ts" });
  else L.push({ t: "! search disabled: working from what I was given", c: "warn" });
  if (t.read) L.push({ t: "▸ read: handler.ts, handler.test.ts" });
  else L.push({ t: "! read disabled: can't see the code", c: "warn" });
  if (cfg.perm === "plan") {
    L.push({ t: "✓ plan ready. waiting for my approval (plan-only)", c: "ok" });
    return L;
  }
  if (!t.edit) {
    L.push({ t: "✗ blocked: edit tool is off. reporting findings only", c: "err" });
  } else {
    if (cfg.perm === "ask") L.push({ t: "? edit handler.ts. approve? → you: y", c: "ask" });
    else L.push({ t: "✎ edited handler.ts (auto-accepted)" });
    L.push({ t: r.small ? "✎ diff: +14 −2 (small, one concern)" : "✎ diff: +14 −2" });
  }
  if (r.tests) {
    if (t.bash) L.push({ t: "$ npm test → 14 passed", c: "ok" });
    else L.push({ t: "! can't run tests: shell is off", c: "warn" });
  }
  if (r.secrets) L.push({ t: "▸ guard: .env untouched" });
  L.push({ t: `done · ${cfg.model} model · effort ${cfg.effort}/5`, c: "ok" });
  return L;
}

export default function AgentBay({ embedded = false, onClose }) {
  const [id, setId] = useState(AGENTS[0].id);
  const [cfgs, setCfgs] = useState(() => Object.fromEntries(AGENTS.map((a) => [a.id, structuredClone(a.defaults)])));
  const [log, setLog] = useState([]);
  const [shown, setShown] = useState(0);
  const timer = useRef(null);
  const agent = AGENTS.find((a) => a.id === id);
  const cfg = cfgs[id];

  const stop = () => clearInterval(timer.current);
  useEffect(() => {
    stop();
    setLog([]);
    setShown(0);
    return stop;
  }, [id]);

  const patch = (fn) => {
    setCfgs((c) => {
      const next = structuredClone(c[id]);
      fn(next);
      return { ...c, [id]: next };
    });
    stop();
    setLog([]);
    setShown(0);
  };

  const run = () => {
    stop();
    const lines = buildRun(cfg);
    setLog(lines);
    setShown(0);
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= lines.length) stop();
    }, 420);
  };

  const toolList = TOOLS.filter(([k]) => cfg.tools[k]).map(([k]) => k);
  const ruleList = RULES.filter(([k]) => cfg.rules[k]).map(([k]) => k);
  const preview = [
    `agent: ${agent.id}`,
    `model: ${cfg.model}`,
    `effort: ${cfg.effort}/5`,
    `permissions: ${cfg.perm}`,
    `tools: [${toolList.join(", ")}]`,
    `rules: [${ruleList.join(", ")}]`,
  ].join("\n");

  const body = (
    <div className="bay">
      <div className="bots" role="radiogroup" aria-label="Choose an agent">
        {AGENTS.map((a, i) => (
          <button
            key={a.id}
            role="radio"
            aria-checked={a.id === id}
            className={`bot ${a.id === id ? "on" : ""}`}
            style={{ "--d": `${i * 0.5}s` }}
            onClick={() => setId(a.id)}
          >
            <span className="bot-art"><Bot id={a.id} /></span>
            <span className="bot-name">{a.name}</span>
            <span className="bot-role">{a.role}</span>
          </button>
        ))}
      </div>

      <div className="panel">
        <div className="panel-col">
          <h3 className="panel-title">{agent.name} <span>settings</span></h3>
          <p className="panel-blurb">{agent.blurb}</p>
          <p className="source">defined in <code>{agent.source}</code>. Only its tools and model (where it sets one) are real. Effort, permissions and guardrails are for the simulator.</p>
          <ol className="steps">
            {agent.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>

          <fieldset className="fs">
            <legend>Model</legend>
            <div className="seg">
              {MODELS.map(([k, label]) => (
                <label key={k}>
                  <input type="radio" name={`m-${id}`} checked={cfg.model === k} onChange={() => patch((c) => { c.model = k; })} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="fs">
            <label htmlFor={`eff-${id}`} className="legend">Effort <b>{cfg.effort}/5</b></label>
            <input id={`eff-${id}`} type="range" min="1" max="5" step="1" value={cfg.effort} onChange={(e) => patch((c) => { c.effort = Number(e.target.value); })} />
          </div>

          <fieldset className="fs">
            <legend>Permissions</legend>
            <div className="perms">
              {PERMS.map(([k, label, hint]) => (
                <label key={k} className={cfg.perm === k ? "perm on" : "perm"}>
                  <input type="radio" name={`p-${id}`} checked={cfg.perm === k} onChange={() => patch((c) => { c.perm = k; })} />
                  <span><b>{label}</b><small>{hint}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="fs">
            <legend>Tools</legend>
            <div className="switches">
              {TOOLS.map(([k, label]) => (
                <label key={k} className="sw">
                  <input type="checkbox" checked={cfg.tools[k]} onChange={(e) => patch((c) => { c.tools[k] = e.target.checked; })} />
                  <span className="track" /><span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="fs">
            <legend>Guardrails</legend>
            <div className="switches">
              {RULES.map(([k, label]) => (
                <label key={k} className="sw">
                  <input type="checkbox" checked={cfg.rules[k]} onChange={(e) => patch((c) => { c.rules[k] = e.target.checked; })} />
                  <span className="track" /><span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button className="btn" onClick={() => patch((c) => Object.assign(c, structuredClone(agent.defaults)))}>Reset to my defaults</button>
        </div>

        <div className="panel-col">
          <div className="code-title">live config</div>
          <pre className="code">{preview}</pre>
          <div className="code-title">simulated run <em>(illustration, not a real agent)</em></div>
          <button className="btn primary" onClick={run}>▶ Run: “{TASK}”</button>
          <div className="runlog" aria-live="polite">
            {log.slice(0, shown).map((l, i) => <div key={i} className={`tl ${l.c || ""}`}>{l.t}</div>)}
            {!log.length && <div className="tl dim">Change any setting, then run the same task and watch the outcome change.</div>}
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) return body;

  return (
    <div className="overlay" role="dialog" aria-label="How I work with coding agents">
      <div className="overlay-in">
        <div className="overlay-head">
          <div>
            <div className="eyebrow">// agent bay</div>
            <h2>How I work with coding agents</h2>
            <p>We all work with AI now. This is how I'd go about it. Pick an agent, tune its settings, and run the same task to see what changes.</p>
          </div>
          <button className="x" onClick={onClose} aria-label="Close agent bay">×</button>
        </div>
        {body}
      </div>
    </div>
  );
}
