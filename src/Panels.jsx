import { PROFILE, STACK, TESTIMONIAL } from "./content.js";

export function Overlay({ eyebrow, title, intro, onClose, children }) {
  return (
    <div className="overlay" role="dialog" aria-label={title}>
      <div className="overlay-in narrow">
        <div className="overlay-head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2>{title}</h2>
            {intro && <p>{intro}</p>}
          </div>
          <button className="x" onClick={onClose} aria-label={`Close ${title}`}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function AboutPanel({ onClose }) {
  return (
    <Overlay eyebrow="// about" title="About me" onClose={onClose}>
      <div className="panel-col">
        <p className="panel-blurb">{PROFILE.bio}</p>
        <p className="panel-blurb">{PROFILE.learning}</p>
        <dl className="stack">
          {STACK.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <blockquote>“{TESTIMONIAL.quote}” <cite>{TESTIMONIAL.who}</cite></blockquote>
        <div className="actions" style={{ marginTop: 20 }}>
          <a className="btn primary" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </Overlay>
  );
}

export function ContactPanel({ onClose }) {
  return (
    <Overlay eyebrow="// contact" title="Say hello" intro="Leave your details and I'll get back to you." onClose={onClose}>
      <div className="panel-col">
        <form method="POST" action={PROFILE.formAction} className="form">
          <input type="text" name="name" placeholder="Name" autoComplete="name" required aria-label="Name" />
          <input type="email" name="email" placeholder="Email" autoComplete="email" required aria-label="Email" />
          <textarea name="message" placeholder="Message" rows="5" required aria-label="Message" />
          <button type="submit">Send</button>
        </form>
        <div className="actions">
          <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </Overlay>
  );
}
