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
| `APK_DOWNLOAD_PATH` | Optional local public APK path under `/downloads/`; defaults to the published staging release when the default local file is absent |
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

### Android APK download

The landing page links to the [Kandetham V2 staging pre-release](https://github.com/gokulbijoy-here/kandetham-landing-page/releases/tag/v2.0.0-staging.3) on GitHub. The verified Android binary is hosted as a release asset rather than committed to Git history:

- [Kandetham_V2_0.1.2.apk](https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.3/Kandetham_V2_0.1.2.apk) (64.1 MiB)
- SHA-256: `eb7b849e0d4ffa1bac5875c245b8e89a11b9a65750fd4736e39013383952b8f8`
- Version 0.1.2 (version code 3): automatic animated-icon onboarding, safe-area layout fixes, location selector improvements, photo/send icons, OTP autofill and automatically configured staging backend.
- Staging backend: `https://kandetham-staging-756980589411.asia-south1.run.app`
- Debug-signed test build; only explicitly permitted staging phone numbers can sign in. This is not a production or Play Store release. Use synthetic test data only.

To replace it with a local APK, place the file at `artifacts/kandetham/public/downloads/kandetham.apk`, or set `APK_DOWNLOAD_PATH` to an existing APK within `public/downloads/`. The legacy default path falls back to the verified staging release if absent. Other missing local paths and arbitrary external URLs do not enable the button. Rebuild/redeploy after changing configuration. Verify installation and authenticated end-to-end flows before announcing a production release.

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
│   └── downloads/.gitkeep           # Optional local APK override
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
│       ├── apk-download.ts          # Verified staging asset and optional local APK override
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
- The staging APK has now been published to GitHub with a matching SHA-256 digest. The notes above describe the earlier website checks; live landing-page redeployment and Android end-to-end testing still need verification.
