import { useEffect, useRef, useState } from "react";
import { NODES, PROFILE, STACK } from "./content.js";
import { setTheme, toggleTheme } from "./theme.js";

const BOOT = [
  "andrew.gomez v2.0 — type `help`, click a node, or use the chips below.",
];

export default function Terminal({ activeId, setActive, openDemo, openAgents, openPanel }) {
  const [lines, setLines] = useState(() => BOOT.map((t) => ({ t, c: "dim" })));
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const active = NODES.find((n) => n.id === activeId);
  const nm = (n) => n?.cmd || n?.id; // terminal-facing name (id is the internal key)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  useEffect(() => {
    const f = () => {
      setOpen(true);
      setTimeout(() => inputRef.current?.focus(), 30);
    };
    window.addEventListener("focus-terminal", f);
    return () => window.removeEventListener("focus-terminal", f);
  }, []);

  // keep the terminal in sync when a node is picked by clicking the 3D scene
  const prevActive = useRef(null);
  useEffect(() => {
    if (activeId && activeId !== prevActive.current) {
      const n = NODES.find((x) => x.id === activeId);
      setLines((l) => [...l, { t: `~/${nm(n)}  ${n.tagline}`, c: "ok" }]);
    }
    prevActive.current = activeId;
  }, [activeId]);

  const say = (arr) => setLines((l) => [...l, ...arr.map((t) => (typeof t === "string" ? { t } : t))]);
  const find = (q) => {
    const s = q.toLowerCase();
    return (
      NODES.find((n) => n.id === s || n.cmd === s) ||
      NODES.find((n) => n.id.startsWith(s) || nm(n).startsWith(s) || n.label.toLowerCase().startsWith(s))
    );
  };

  const run = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const [cmd, ...rest] = input.split(/\s+/);
    const arg = rest.join(" ");
    say([{ t: `$ ${input}`, c: "cmd" }]);
    switch (cmd.toLowerCase()) {
      case "help":
        say([
          "ls              list projects",
          "cd <project>    fly to a project   (cd .. to go back)",
          "open            open links for the current project",
          "demo            launch the live demo (when there is one)",
          "agents          open my coding-agent bay",
          "about / contact open those panels",
          "theme           switch orange / green",
          "whoami / stack  about me / what I build with",
          "(press / anywhere to jump here, ←/→ to browse)",
          "(scroll or pinch to zoom, double-click empty space to reset)",
          "resume          open my résumé",
          "clear",
        ]);
        break;
      case "ls":
        say(NODES.map((n) => `${nm(n).padEnd(11)} ${n.tagline}`));
        break;
      case "cd": {
        if (!arg || arg === "~" || arg === "..") {
          setActive(null);
          say([{ t: "~", c: "ok" }]);
        } else {
          const n = find(arg);
          if (n) setActive(n.id);
          else say([{ t: `cd: no such project: ${arg}. try \`ls\``, c: "err" }]);
        }
        break;
      }
      case "open":
        if (!active) say([{ t: "open: cd into a project first", c: "err" }]);
        else if (!active.links.length) say(["No public links for this one (it's professional work)."]);
        else active.links.forEach(([label, href]) => window.open(href, "_blank", "noopener"));
        break;
      case "demo":
        if (active?.demo) openDemo(active.demo);
        else say([{ t: active ? "No live demo for this project." : "demo: cd into a project first", c: "err" }]);
        break;
      case "about":
      case "contact":
        openPanel(cmd.toLowerCase());
        break;
      case "theme":
        if (arg === "green" || arg === "orange") setTheme(arg);
        else toggleTheme();
        say([{ t: "theme switched", c: "ok" }]);
        break;
      case "agents":
        openAgents();
        break;
      case "whoami":
        say([PROFILE.name, PROFILE.sub]);
        break;
      case "stack":
        say(STACK.map(([k, v]) => `${k.padEnd(10)} ${v}`));
        break;
      case "resume":
        window.open(PROFILE.resume, "_blank", "noopener");
        say(["opening résumé…"]);
        break;
      case "clear":
        setLines([]);
        break;
      default:
        say([{ t: `${cmd}: command not found. try \`help\``, c: "err" }]);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      run(value);
      if (value.trim()) setHistory((h) => [value, ...h]);
      setHIdx(-1);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHIdx(i);
        setValue(history[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(i);
      setValue(i >= 0 ? history[i] : "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = value.match(/^cd\s+(.*)$/i);
      if (m) {
        const n = find(m[1]);
        if (n) setValue(`cd ${nm(n)}`);
      }
    }
  };

  const chips = [
    ["ls", "ls"],
    ["whoami", "whoami"],
    ["agents", "agents"],
    ["about", "about"],
    ["contact", "contact"],
    ...NODES.map((n) => [`cd ${nm(n)}`, nm(n)]),
  ];

  return (
    <section className={`terminal ${open ? "" : "min"}`} aria-label="Terminal">
      <div className="term-bar">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="term-title">~/{nm(active) || "portfolio"} — zsh</span>
        <button className="term-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "minimize" : "terminal"}
        </button>
      </div>
      {open && (
        <div className="term-body" ref={bodyRef} role="log" aria-live="polite" onClick={() => inputRef.current?.focus()}>
          {lines.map((l, i) => (
            <div key={i} className={`tl ${l.c || ""}`}>{l.t}</div>
          ))}
          <label className="term-input">
            <span className="prompt">{active ? `~/${nm(active)}` : "~"} $</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="Terminal command"
            />
          </label>
        </div>
      )}
      <div className="chips">
        {chips.map(([c, label]) => (
          <button key={c} onClick={() => run(c)} className="chip">{label}</button>
        ))}
        {activeId && <button onClick={() => run("cd ..")} className="chip chip-back">← back</button>}
      </div>
    </section>
  );
}
