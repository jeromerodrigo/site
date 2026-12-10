# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

Personal site & blog of Jerome Rodrigo. Hugo static site, deployed to Netlify from `main`. No JavaScript build, no theme — `layouts/` is the whole UI.

## Toolchain

- Tools and versions are pinned in `mise.toml`. Install [mise](https://mise.jdx.dev) once; `mise run test` auto-installs missing tools, or run `mise install` first.
- Hugo is the **extended** build at the version pinned in `netlify.toml` (currently 0.172.0). `mise.toml` and `netlify.toml` must agree — `mise run test:toolchain` fails on drift.
- With mise active, a bare `hugo` in this repo resolves to the pinned extended build.
- Node (pinned in `mise.toml`) is needed for the Playwright MCP server in `opencode.json`.

## Commands

- `mise run serve` — dev server at http://localhost:1313
- `mise run build` — production build into `public/`
- `mise run test` — strict build + toolchain, output, and SRI checks; needs network for the SRI step

Run `mise run test` before reporting a change as done.

## Repo map

- `content/` — pages and blog posts (Markdown only)
- `data/about.toml` — data behind the About page (companies, projects, certifications, awards, socials)
- `assets/` — CSS and images processed by Hugo
- `layouts/` — templates; `static/` — copied verbatim
- `netlify.toml` — deploy config and the Hugo version pin

## Conventions & gotchas

- Layouts use the post-0.146 flat structure: `baseof.html`, `home.html`, `page.html`, `list.html`, `taxonomy.html`, `<section>/page.html`, `_partials/`, `_markup/`. Do not reintroduce `layouts/_default/`.
- Data: `hugo.Data.about`, never `.Site.Data` (removed in newer Hugo).
- Page state: `.Store`, never `.Scratch`.
- Locale: `locale` in `config.toml`, `.Site.Language.Locale` in templates. Not `languageCode` / `.Site.LanguageCode`.
- Reserved front-matter fields: read with `.Title` and `.RawSummary`. `_partials/head.html` uses `index .Params "title"` on purpose to test for an explicit front-matter title — dot access is deprecated and `.Title` is always non-empty, which would change page titles. Don't simplify it.
- Content files must be `.md`; Hugo's security policy blocks `.html` content files.
- Bootstrap CSS loads from jsDelivr, pinned by version **and** SRI hash in `_partials/head.html`. Bump both together; recompute with:
  `curl -sSL <css-url> | openssl dgst -sha384 -binary | openssl base64 -A` (prefix `sha384-`). `mise run test:sri` enforces the match.
- Don't commit `public/`, `resources/_gen/`, or `.playwright-mcp/` (all gitignored). Leave changes uncommitted unless asked.

## Verifying visually

`opencode.json` configures the Playwright MCP server (headless Chromium, pinned `@playwright/mcp`). For visual or behavioral changes:

1. Run `mise run serve`.
2. Navigate to the affected page (`http://localhost:1313/`, `/about/`, `/blog/`, `/tags/`), snapshot or screenshot it.
3. Check `browser_console_messages` for errors and `browser_network_requests` for failed requests — a stale SRI hash shows up as a blocked stylesheet.
