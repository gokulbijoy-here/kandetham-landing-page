# Kandetham — Official Landing Website

A standalone marketing website for Kandetham, an AI-assisted community Lost & Found platform focused on Kerala. Built with Next.js App Router, TypeScript, Tailwind CSS, Lucide, Zod and Resend. No mobile-app backend or database is required.

## Run locally

Run from the repository root. Use the existing pnpm workspace, not npm.

```sh
pnpm install --frozen-lockfile
pnpm --filter @workspace/kandetham run dev
```

Local default is port 3000. Replit's managed website workflow supplies its own port. Open the website Preview in Replit.

```sh
pnpm --filter @workspace/kandetham run lint
pnpm --filter @workspace/kandetham run typecheck
pnpm --filter @workspace/kandetham run test
pnpm --filter @workspace/kandetham run build
pnpm --filter @workspace/kandetham run serve
```

## Configuration

Use secure environment settings on the hosting provider. For local development, copy `.env.example` into `.env.local` inside this package. Never commit credentials.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend API key with sending permission |
| `CONTACT_TO_EMAIL` | Real team inbox receiving contact messages |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend; supports `Kandetham <address>` format |
| `APK_DOWNLOAD_PATH` | Optional public APK URL path; defaults to `/downloads/kandetham.apk` |
| `SITE_URL` | Real published origin, including `https://`, for canonical URL, Open Graph image and sitemap |

The page is prerendered during production builds. Rebuild after adding/replacing the APK or changing public-facing configuration, including the contact configuration status or `SITE_URL`.

### Enable Resend

1. Connect Resend or obtain a sending key from your Resend account.
2. Verify a sending domain and its required DNS records.
3. Set the three contact variables above. Use your actual recipient; none is invented.
4. Restart locally or rebuild/redeploy in production.
5. Submit one enquiry to a controlled inbox. Check Resend's delivery event and receipt in that inbox before considering delivery verified.

`POST /api/contact` accepts `{name,email,subject,message,website}`. `website` is the honeypot and must stay empty. Client and server validation use the same Zod schema. The server checks origin, bounds JSON payloads, escapes HTML, uses a verified sender with the visitor as Reply-To, and rate-limits to five requests per ten minutes per proxy-supplied IP.

The rate limiter is intentionally basic and process-local. For multi-instance or serverless hosting, add a shared Redis-backed limiter or hosting firewall for stronger protection. Configure the trusted hosting proxy to overwrite forwarded-IP headers. Email messages are not stored by this website.

No credentials were supplied, so actual email delivery has **not** been verified. Valid submissions return HTTP 503 while unconfigured; no false success is shown.

### Add the Android APK

Place the real release at:

```text
artifacts/kandetham/public/downloads/kandetham.apk
```

Or place it elsewhere within `public/downloads/` and set `APK_DOWNLOAD_PATH` to that public URL. Paths outside that directory, traversal paths and nonexistent files cannot enable the download button. Rebuild/redeploy after adding it. The browser download filename is `kandetham.apk`.

No APK was provided, so downloads are disabled and have **not** been tested with a real app file. Test the published URL and install the actual release on an Android device before announcing it. For a large APK, use durable asset hosting in a later release rather than committing large binaries to Git.

### SEO

Title, description, Open Graph metadata, actual-logo favicon, semantic HTML, accessible labels, robots and sitemap routes are included. Set `SITE_URL` to the real published origin before the production build. Until then, canonical URLs are omitted and the sitemap is intentionally empty; no fake domain is emitted. Google Fonts use `display=swap`. The phone is explicitly identified as a conceptual illustration, not a real app screenshot.

## Deploy to Vercel

1. Import this pnpm monorepo into Vercel from your Git provider.
2. Set Root Directory to `artifacts/kandetham` and Framework Preset to **Next.js**.
3. Enable access to files outside the Root Directory if prompted, so pnpm workspace/catalog resolution can use the repository root.
4. Use the workspace lockfile for installation. Build command is `pnpm run build`; let Next.js choose its output directory.
5. Add the configuration above to Vercel's project environment settings, including the actual production `SITE_URL`.
6. Deploy, then verify navigation, contact delivery, the APK download, `/robots.txt` and `/sitemap.xml` on the real domain.

Do not use a static HTML export: the contact route needs the Node.js runtime. Publishing from Replit also uses the Next.js production server configured for this artifact.

## Created and modified files

The pre-existing API service, database libraries and canvas were left functionally unchanged.

```text
artifacts/kandetham/
├── .env.example                    # All required/configurable variable names
├── .replit-artifact/artifact.toml   # Managed dev and Next production service
├── README.md                       # Setup, handoff and launch checklist
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.mjs                  # Next config and security headers
├── package.json                    # Scripts and dependencies
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   ├── brand/
│   │   ├── logo.png                 # Original attached logo
│   │   ├── kandetham-logo.png        # Original logo asset copy
│   │   └── logo-mark.png            # Cropped navbar/footer logo
│   └── downloads/.gitkeep           # Put the real APK here
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/landing/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Download.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Logo.tsx
│   │   ├── Navbar.tsx
│   │   ├── PhoneMockup.tsx
│   │   └── RevealObserver.tsx
│   └── lib/
│       ├── config.ts
│       ├── email.ts
│       ├── rate-limit.ts
│       └── validation.ts
└── tests/contact.test.ts
```

The initial Vite app entry files/configuration were removed in favor of Next.js. Unused scaffold UI utilities remain available but are not imported into the landing page. Root lockfile and ignore rules were updated; project instructions and product-scope memory were added.

## Verification

- Production Next.js compilation and TypeScript checks passed.
- ESLint passed for the application.
- Six automated tests passed for validation, escaping, throttling and honest missing-configuration states.
- HTTP checks confirmed home/robots/sitemap return 200, malformed form input returns 400, invalid origins return 403, honeypot submissions return 400, and unconfigured delivery returns 503.
- Desktop and 390px mobile browser checks passed for navigation, menu toggling, form validation, honest HTTP 503 feedback and disabled APK downloads. A 320px clipping issue was fixed with constrained grids and responsive type, then checked separately.
- The repository-wide typecheck also checks the unrelated canvas template, which currently has a Vite plugin type mismatch. The Kandetham application check passes independently.
- No Lighthouse score, real APK download or successful email delivery is claimed without measurement/configuration.
