# AGENTS.md

## Context
- Static portfolio for Ram\u00f3n C\u00e9spedes (UI/UX Designer, Frontend Developer). Git repo, `main` branch.
- Stack: vanilla HTML/CSS/JS (no build). Entry: `index.html` -> `styles/main.css`, `scripts/app.js`.
- Structure:
  - `index.html`: header (brand + roles) and `<main id="app">`; loads project data script then app script.
  - `scripts/app.js`: hash router (`#proyectos` default, `#proyectos/<slug>` detail, `#sobre-mi`); reads project data from `window.PROJECTS_DATA` (`projects/projects.js`, works on `file://`) with `fetch()` fallback to the JSON files; renders via string templates + `escapeHtml()`.
  - `styles/main.css`: CSS variables, sticky header/layout, project cards `.project-media` (aspect-ratio `14/8`), project detail slide stack (`.project-slides`, `.project-slide`, no gaps).
  - `projects/index.json`: ordered list of project slugs (card/detail order).
  - `projects/projects.js`: runtime manifest (`window.PROJECTS_DATA`) used by the browser; keep in sync with the per-project JSON files.
  - `projects/<slug>/project.json`: `{ "name", "description", "cover", "slides": [] }` (card data + slide filenames).
  - `projects/<slug>/slides/`: presentation PNGs listed in `slides` array, rendered top-to-bottom with no spacing.
- Design: font = Lexend (light/300) everywhere; accent `--accent: #7C90CB` used for active nav item and brand role lines.
- Content language: portfolio/UI text in Spanish; code, folders, file names, and JSON keys in English.
- Assets: cover images in `assets/images/` (PulpSurvival.png, MyBoard.png, GrowRead.png, BlackKing.png); slide copies live in each project's `slides/` folder.

## Workflow (steps)
1. **Read before editing**: review `index.html`, `scripts/app.js`, `styles/main.css`, and relevant assets; follow existing patterns.
2. **Locate the change**: project data -> `projects/<slug>/project.json` + `projects/projects.js` + `projects/index.json`; markup -> render functions in `scripts/app.js`; styles -> `styles/main.css`; static header -> `index.html`.
3. **Keep changes minimal**: match current style (vanilla IIFE, CSS vars, no comments unless requested); use `escapeHtml()` when injecting data.
4. **Watch encoding (critical)**: files are UTF-8. Do NOT pass literal accented chars through PowerShell here-strings (they get corrupted to `?`). For text fixes, use Python with `\uXXXX` escapes or a temporary `.py` script, then verify bytes.
5. **Verify**: open in browser (works via `file://` through `projects/projects.js`; `fetch()` path needs a local server like `python -m http.server`). Check cards, overlay/hover, detail slides (stacked, no gaps), and responsive behavior. No lint/tests/build configured.
6. **Update this `AGENTS.md`** if structure, conventions, or gotchas change.
7. **Suggest an English commit message** (concise), but do not commit.
