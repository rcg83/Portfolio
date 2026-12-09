# AGENTS.md

## Context
- Static portfolio for Ramón Céspedes (UI/UX Designer, Frontend Developer). Git repo, `main` branch.
- Stack: vanilla HTML/CSS/JS (no build). Entry: `index.html` -> `styles/main.css`, `scripts/app.js`.
- Structure:
  - `index.html`: header (brand + roles) and `<main id="app">`.
  - `scripts/app.js`: hash router (`#proyectos` default, `#sobre-mi`); `projects` array ({number,title,description,slug,image}); renders via string templates + `escapeHtml()`.
  - `styles/main.css`: CSS variables, sticky header/layout, project cards `.project-media` (aspect-ratio `14/8`, image cover + hover/overlay), `.site-main` with no top padding.
- Design: font = Lexend (light/300) everywhere; accent `--accent: #7C90CB` used for active nav item and brand role lines.
- Assets: `assets/images/PulpSurvival.png`, `GrowRead.png`, `MyBoard.png`, `BlackKing.png` (mapped 1-4 in `projects`).

## Workflow (steps)
1. **Read before editing**: review `index.html`, `scripts/app.js`, `styles/main.css`, and relevant assets; follow existing patterns.
2. **Locate the change**: project data -> `projects` in `scripts/app.js`; markup -> render functions in `scripts/app.js`; styles -> `styles/main.css`; static header -> `index.html`.
3. **Keep changes minimal**: match current style (vanilla IIFE, CSS vars, no comments unless requested); use `escapeHtml()` when injecting data.
4. **Watch encoding (critical)**: files are UTF-8. Do NOT pass literal accented chars through PowerShell here-strings (they get corrupted to `?`). For text fixes, use Python with `\uXXXX` escapes or a temporary `.py` script, then verify bytes.
5. **Verify**: open `index.html` in a browser; check images/paths, hover/overlay, and responsive behavior. No lint/tests/build configured.
6. **Update this `AGENTS.md`** if structure, conventions, or gotchas change.
7. **Suggest an English commit message** (concise), but do not commit.
