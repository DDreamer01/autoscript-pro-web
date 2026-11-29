# autoscript-pro-web

Web frontend, documentation hub, and Licensing Portal for **ImagiTech autoscript-pro**, live at [pro.imagitech.online](https://pro.imagitech.online).

## Architecture

- **Framework:** [Astro](https://astro.build/) `5.1.8` (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** Self-hosted `@fontsource/space-grotesk` and `@fontsource/ibm-plex-mono` (no external Google Fonts requests)
- **Theming:** Light (**Warm Technical Paper**, `#F6F4EF`) and Dark (**Industrial Slate Navy**, `#0E1522`), persisted in `localStorage` under `imagitech-theme`
- **Localization:** Static multi-locale build across `en`, `zh`, and `ru` (`40` HTML pages total) with a custom navbar language dropdown
- **Edge Entrypoint:** Cloudflare Worker (`src/worker.ts`) serving static assets from `./dist`, rewriting `/favicon.ico` to `/favicon.svg`, and proxying `/api/*` via a Cloudflare Service Binding (`env.API`) to `imagitech-api`

## Project Layout

```text
autoscript-pro-web/
├── public/
│   ├── favicon.svg              # Site icon
│   ├── og-image.svg             # Open Graph card
│   └── images/menu-dashboard.png
├── src/
│   ├── components/
│   │   ├── DocsShell.astro      # Shared docs sidebar, section tabs & feedback footer
│   │   ├── Footer.astro         # Global footer links & support handles
│   │   ├── HomeView.astro       # Proof-first landing page & redacted Ubuntu install log
│   │   ├── Navbar.astro         # Responsive header, theme toggle & language dropdown
│   │   ├── PortalApp.astro      # Client-side OTP signup/reset, login, IP & DNS manager
│   │   └── TerminalHud.astro    # Tabbed CLI & output reference switcher
│   ├── i18n/
│   │   └── translations.ts      # en, zh, ru copy & per-page meta descriptions
│   ├── layouts/
│   │   └── Layout.astro         # Font imports, theme init script, canonical & OG tags
│   ├── pages/
│   │   ├── index.astro          # Root English home page (/)
│   │   └── [lang]/
│   │       ├── index.astro      # /{en,zh,ru}/
│   │       ├── quickstart.astro
│   │       ├── protocols.astro
│   │       ├── pricing.astro
│   │       ├── changelog.astro
│   │       ├── status.astro
│   │       ├── about.astro
│   │       ├── support.astro
│   │       ├── portal.astro
│   │       └── docs/
│   │           ├── index.astro
│   │           ├── learn.astro
│   │           ├── deployment.astro
│   │           └── clients.astro
│   ├── styles/
│   │   └── global.css           # Light/dark CSS variables & utility styles
│   └── worker.ts                # Cloudflare Worker asset/API router
├── astro.config.mjs
├── package.json
└── wrangler.toml
```

## Development

```bash
npm install
npm run dev       # Local Astro dev server
npm run build     # Build 40 static pages into ./dist
npm run preview   # Preview built ./dist locally
```

> **Note:** On older x86_64 VMs without AVX2/BMI2 support, stay on `astro@^5.1.8` (which compiles cleanly via WASM). Newer `@astrojs/compiler` native bindings may fail on older virtual CPUs.

## Deployment (Cloudflare Workers)

Deployment requires `CLOUDFLARE_API_TOKEN` (with Workers Scripts + Workers KV/D1 as needed and `Zone -> Workers Routes -> Edit` for `pro.imagitech.online`) and `CLOUDFLARE_ACCOUNT_ID`:

```bash
npm run build
npx wrangler deploy
```

`wrangler.toml` binds:
- `ASSETS` -> `./dist`
- `API` -> `imagitech-api` Worker service (handles `/api/v1/*` auth, OTP email via Brevo, IP whitelisting, IP swap, DNS provisioning, and status probes)
- Custom domain route: `pro.imagitech.online`

## Support & Contact

- **Email:** `vpn@imagitech.online`
- **Telegram Support:** `@DR34_M3R`
- **Automated Licensing Bot:** `@imagivpnbot`
