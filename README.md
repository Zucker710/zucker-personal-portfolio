# Zucker — Personal Portfolio

A responsive, bilingual (Traditional Chinese / English) general-purpose personal brand portfolio. Built with plain HTML, CSS, and vanilla JavaScript. No build tools, package manager, framework, backend, or environment variables are required.

## Directory

- `index.html` — main portfolio website
- `resume.html` — print-friendly résumé; use browser print to save as PDF
- `styles.css` — editorial visual system and responsive layout
- `script.js` — language toggle, mobile navigation, and reveal-on-scroll motion
- `assets/profile-photo.webp` — hero portrait
- `assets/graduation-group-optional.webp` — optional graduation photo; not displayed until permission is confirmed
- `assets/favicon.svg` — browser icon
- `CLAUDE.md` — persistent instructions for Claude Code
- `PROJECT_BRIEF.md` — factual profile and content source of truth
- `CLAUDE_HANDOFF_PROMPT.md` — initial Claude handoff prompt
- `MIGRATION_GUIDE_CLAUDE.md` — detailed setup, migration, context, GitHub, and deployment guide

## Local preview

No install step is required. With Python installed, run from the project root:

```powershell
py -m http.server 8000
```

Open <http://localhost:8000>. Stop with `Ctrl + C`.

## Publish with GitHub Pages

1. Create a GitHub repository, preferably `zucker-personal-portfolio`.
2. Upload the full project contents, including `assets/`, to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
5. Open the Pages URL displayed by GitHub.

See `MIGRATION_GUIDE_CLAUDE.md` for Claude Projects, Claude Code, GitHub integration, testing, and deployment steps.

## Before public launch

- Keep the graduation group photo out of the public repository unless everyone shown has agreed.
- Do not publish TOEIC candidate IDs, QR codes, passport/ID details, the full birth date, phone/LINE, the military unit name, confidential work documents, or credentials.
- Facts are tracked in `PROJECT_BRIEF.md`; update it first when information changes.

## Brand and design

The visual direction is Editorial Modern: deep ink/navy, warm ivory, muted sage, and restrained terracotta. Content emphasizes communication, execution, information organization, coordination, adaptability, and continuous learning rather than a single target industry.
