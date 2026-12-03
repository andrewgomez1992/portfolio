import { NODES, PROFILE, STACK, TESTIMONIAL } from "./content.js";
import AgentBay from "./Agents.jsx";
import { toggleTheme, useTheme } from "./theme.js";

export default function Plain({ goWorld, canWorld }) {
  const theme = useTheme();
  return (
    <div className="plain">
      <header className="plain-head">
        <strong>{PROFILE.name}</strong>
        <nav>
          <a href="#work">Work</a>
          <a href="#agents">AI agents</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          <button className="link-btn" onClick={toggleTheme} aria-label={`Switch color theme, currently ${theme.name}`}>◐ {theme.name}</button>
          {canWorld && <button className="link-btn" onClick={goWorld}>Enter 3D world →</button>}
        </nav>
      </header>

      <main>
        <section className="plain-hero">
          <h1>{PROFILE.headline}</h1>
          <p>{PROFILE.sub}</p>
        </section>

        <section id="work" className="plain-sec">
          <h2>Work</h2>
          {NODES.map((n, i) => (
            <article key={n.id} className="plain-item">
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3>{n.label} <span className="muted">· {n.tagline}</span></h3>
                <p>{n.description}</p>
                <p className="tags">{n.stack.join(" · ")}</p>
                <p className="links">
                  {n.links.map(([l, h]) => (
                    <a key={l} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section id="agents" className="plain-sec">
          <h2>How I work with coding agents</h2>
          <p>We all work with AI now. This is how I'd go about it. Pick an agent, tune its settings, and run the same task to see what changes.</p>
          <div className="embedded-bay"><AgentBay embedded /></div>
        </section>

        <section id="about" className="plain-sec">
          <h2>About</h2>
          <p>{PROFILE.bio}</p>
          <p>{PROFILE.learning}</p>
          <dl className="stack">
            {STACK.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <blockquote>“{TESTIMONIAL.quote}” <cite>{TESTIMONIAL.who}</cite></blockquote>
        </section>

        <section id="contact" className="plain-sec">
          <h2>Contact</h2>
          <form method="POST" action={PROFILE.formAction} className="form">
            <input type="text" name="name" placeholder="Name" autoComplete="name" required aria-label="Name" />
            <input type="email" name="email" placeholder="Email" autoComplete="email" required aria-label="Email" />
            <textarea name="message" placeholder="Message" rows="5" required aria-label="Message" />
            <button type="submit">Send</button>
          </form>
          <p className="links">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </p>
        </section>
      </main>
    </div>
  );
}
