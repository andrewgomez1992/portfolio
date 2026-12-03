# Portfolio (drew-gomez.com)

Personal portfolio for Andrew Gomez, a full stack software engineer.

The main view is a 3D scene with one node per project and a small terminal. Click a node, or use the terminal or the nav, to open a project card. The nav also opens an **AI agents** section, an **About** panel and a **Contact** form. A plain-HTML version of the same content is shown instead of the 3D scene when WebGL is unavailable, when the browser asks for reduced motion, or when the 3D code fails to load.

## Stack

- [Vite](https://vite.dev) 6 and [React](https://react.dev) 19
- [Three.js](https://threejs.org) for the 3D scene (loaded as its own chunk, only when the scene is shown)
- Plain CSS in `src/styles.css`; no CSS framework
- Deployed on Vercel (see `vercel.json`)

There are no automated tests.

## Run it

You need Node.js 18, 20, or 22 and newer. That is the range Vite 6 declares in its `engines` field.

```bash
npm install
npm run dev
```

`npm run dev` starts the Vite dev server and prints the local URL.

```bash
npm run build
```

`npm run build` writes the production build to `dist/`. `npm run preview` serves that build locally.

## Layout

```
index.html          page shell: meta tags, fonts, analytics scripts
vite.config.js      Vite config (React plugin)
vercel.json         Vercel settings: Vite framework, npm run build, dist/
public/             résumé PDF, favicon, og-image.png, robots.txt
src/
  content.js        projects, stack, agents and copy: the single source of truth
  main.jsx          entry point
  App.jsx           modes (3D world or plain), nav, hash links, project card
  World.jsx         the Three.js scene
  Terminal.jsx      the terminal and its commands (type `help`)
  Agents.jsx        the AI agents section
  Panels.jsx        About and Contact panels
  Plain.jsx         the plain-HTML version of the site
  theme.js          the green and orange colour themes
  styles.css        all styles
  assets/           images from the previous site; the current code does not use them
legacy/             the previous site (see below)
CLAUDE.md, .claude/ Claude Code setup (see below)
```

Site copy lives in `src/content.js`, not in the components. Projects are the `NODES` array and the agents are the `AGENTS` array.

## The old site

`legacy/` holds the previous version of the site, a Create React App project (React 17, styled-components, Tailwind). It is kept for reference only: it is not part of the build, and it is not edited. It has its own `package.json`, and its image imports point at `../assets`, which does not exist inside `legacy/`, so it does not run as it is.

## Claude Code setup

This repo is set up for work with [Claude Code](https://claude.com/claude-code). What each file does:

- **`CLAUDE.md`**: project instructions that Claude Code reads. It covers the stack, the commands, the layout, the conventions (real buttons and links, 44px touch targets, reduced motion, no claims on the site that are not true) and what never to do (read secrets, edit `legacy/`, push without being asked).
- **`.claude/settings.json`**: denies the Read tool on `.env`, `.env.*` and `secrets/**`. It only covers that tool, not shell commands.
- **`.claude/agents/scout.md`**: a read-only subagent for exploring the code. Its tools are Read, Grep and Glob, its model is Sonnet, and it reports file paths with line numbers and ends with a short plan.
- **`.claude/agents/reviewer.md`**: a read-only subagent for reviewing changes. Its tools are Read, Grep and Glob, its model is Opus, with high effort. It reports problems with file and line, and checks accessibility, behaviour without WebGL or with reduced motion, whether the site copy is true, and that there are no secrets, no new heavy dependencies and no edits to `legacy/`.
- **`.claude/agents/tutor.md`**: a read-only subagent for explaining code. Its tools are Read, Grep and Glob, and it gives a plain-English summary, walks through the flow with file names and line numbers, flags the design decisions a reviewer would ask about, and ends with three questions without answers.
- **`.claude/skills/check/SKILL.md`**: the `/check` skill, which only the user can invoke. It runs `npm run build` and stops if that fails. Then it runs `git status` and `git diff HEAD` and gives a short summary of the changes, any risks, and a suggested one-line commit message. It does not commit or push.

`.claude/settings.local.json`, if present, is git-ignored.

The AI agents section on the site describes these agents. Only each agent's tools and model, where its file sets one, come from the real files. The effort, permission and guardrail settings in that section's simulator are illustrative, and the simulated run is labelled as an illustration, not a real agent.
