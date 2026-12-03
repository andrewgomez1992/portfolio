# Portfolio (drew-gomez.com)

Personal portfolio for Andrew Gomez, full stack engineer. A 3D terminal "world" (Three.js) with a plain-HTML fallback and an "AI agents" section.

## Stack
- Vite + React 19, plain CSS (`src/styles.css`), Three.js for the scene. No Tailwind, no styled-components.
- Deployed on Vercel. Analytics scripts live in `index.html`; leave them alone.

## Commands
- `npm run dev` : local dev server
- `npm run build` : production build (must pass before anything is "done")
- There are no automated tests yet. If you add logic worth testing, say so before adding a test framework.

## Layout
- `src/content.js` : single source of truth for projects, stack, agents and copy. Edit content here, not in components.
- `src/World.jsx` : Three.js scene. `src/Terminal.jsx` : terminal UI. `src/Agents.jsx` : agent bay. `src/Plain.jsx` : plain-HTML site.
- `legacy/` : the old Create React App site, kept for reference. Do not edit or import from it.

## Conventions
- Every interactive element is a real `<button>`, `<a>` or form control, with visible focus and a 44px minimum touch target.
- Respect `prefers-reduced-motion`. The plain site must stay complete and fast without WebGL.
- Keep the bundle lean. Ask before adding a dependency.
- Do not claim anything on the site that is not true. Agent copy in `src/content.js` must match the real files in `.claude/`.

## Never
- Read or print `.env` files or secrets (`.claude/settings.json` only blocks the Read tool on them, so do not reach them through the shell either).
- Edit `legacy/`, `public/Andrew_Gomez_Resume.pdf` or the analytics snippets.
- Push, deploy or force-push without being asked.

## Workflow
Plan first for anything touching more than one file. Run `npm run build` before saying you are done. Keep diffs small and focused.
