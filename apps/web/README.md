# QuantumTrust Network Landing Page (`apps/web/`)

Zero-dependency bilingual (**English / 简体中文**) static site for `https://quantumtrust.network`, implementing the **HSM Monolith × Quorum `Q`** brand identity (`../../brand/`).

## Layout

```text
apps/web/
├── package.json            # Workspace dev/deploy/check scripts (`@qtn/web`, Wrangler devDependency)
├── wrangler.jsonc          # Cloudflare Pages config (`pages_build_output_dir: "./public"`)
├── README.md               # Not uploaded to Pages
└── public/                 # Clean static deploy artifact root
    ├── _headers            # Cloudflare Pages security headers (CSP/HSTS) & cache policy
    ├── index.html          # Overview, use cases, local Devnet, security, fees and roadmap
    ├── caa/index.html      # Test-domain CAA generator and migration guidance
    ├── economics/index.html # Integer burn, annual supply and reward scenarios
    ├── styles.css          # Shared responsive layouts and motion preferences
    ├── app.js              # Language, navigation, demos and tools
    ├── lattice.js          # Hero canvas lifecycle and worker fallback
    ├── lattice-worker.js   # Quorum Q traces, rendered on the worker or main thread
    ├── llms.txt            # English summary
    ├── llms-zh.txt         # Simplified Chinese summary
    └── assets/             # Favicons, logo, social card and illustrations
```

Only `public/` ships. Serve it at the root of the origin so the shared assets and tool links resolve. All three pages support `?lang=zh` and `?lang=en`. Language changes update document links, preserve the current fragment and carry the selection across pages.

## Homepage and tools

- The 4 × 4 Quorum Q starts with 11 of 16 root signers online. Drop one more to see signing halt, then reset. Each square can also be toggled individually. Tab enters the grid once, arrow keys navigate, and Space or Enter toggles a share. This is a local simulation. It has no access to chain or key material.
- The Living Lattice stays in the hero and leaves the copy and controls clear. Packets travel from active signer pins to the Q. A completed round sends a square gold pulse through the lattice. Hover over the field to reveal a miniature Q or click empty space there to send a ripple. The timing is illustrative and controlled by `--motion-tempo` in `styles.css`.
- The canvas stops below quorum, outside the viewport and in hidden tabs. The header control remembers the motion preference. Until explicitly set, it follows `prefers-reduced-motion`. Both the worker and inline fallback use the same frame-synchronized renderer. Browsers with scroll timelines also show a segmented reading indicator below the header.
- The homepage uses native disclosures for handshake estimates, trust architecture, command blocks, security drills and protocol details. The local test workflow requires isolated development keys and the explicit `--dev-single-host-direct-sign` option. The local faucet also requires `--dev` in these examples.
- `/caa/` previews DNS records locally. Use a test domain and preserve existing CA authorizations during migration. `/economics/` models annualized burn and distribution with BigInt arithmetic. Presets illustrate hypothetical usage.
- The browser roadmap links to both the [Chrome Root Program Policy](https://googlechrome.github.io/chromerootprogram/crp/policy/) (automation milestone) and the [Chrome Quantum-resistant Root Program Policy](https://googlechrome.github.io/chromerootprogram/cqrp/policy/) (MTC requirements). QTN has no scheduled root inclusion date.

## Local Preview

```bash
# Quick stdlib server
python3 -B -m http.server 8080 --directory apps/web/public

# Or Cloudflare Pages emulator via pnpm workspace (also applies public/_headers)
pnpm install
pnpm --filter @qtn/web dev
# Append ?lang=zh or ?lang=en to force language

# Syntax-check static JS files
pnpm --filter @qtn/web check
```

## Deploy to Cloudflare Pages (`quantumtrust.network`)

### Option 1: Git Integration (Recommended)

1. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select `quantumtrust-network/qtn`.
2. Set:
   - **Project name**: `quantumtrust-web` (matches `wrangler.jsonc`)
   - **Production branch**: `main`
   - **Root directory**: `apps/web`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `public`
3. Deploy.

### Option 2: Direct Upload via Wrangler CLI

```bash
pnpm install
pnpm --filter @qtn/web exec wrangler login
pnpm --filter @qtn/web exec wrangler pages project create quantumtrust-web --production-branch main
pnpm --filter @qtn/web deploy
```

### Bind Custom Domain (`quantumtrust.network`)

Cloudflare Pages does **not** accept `routes` / `custom_domain` inside `wrangler.jsonc`. Bind the domain in the dashboard after the first deployment:

1. Open **Workers & Pages → `quantumtrust-web` → Custom domains → Set up a custom domain**.
2. Add `quantumtrust.network` (and optionally `www.quantumtrust.network`, redirected to apex via a Cloudflare Redirect Rule).
3. If the `quantumtrust.network` zone is already on Cloudflare DNS, Cloudflare creates the apex `CNAME` (flattened) and provisions the TLS certificate automatically.

> **DNS `CAA` note for Universal SSL**: Do not publish *only* `0 issue "quantumtrust.network"` on the live `quantumtrust.network` zone until Track A is trusted by public browsers. While Cloudflare Universal SSL serves the site, allow Cloudflare's issuing CAs (e.g. `pki.goog` / `letsencrypt.org`) or let Cloudflare manage automatic `CAA` records when binding the domain.
