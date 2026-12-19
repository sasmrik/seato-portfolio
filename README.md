# MKY Digital — Portfolio & Agency Website

Production-ready, multi-page static-exported portfolio and agency website built with **Next.js (App Router, `output: 'export'`)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

Features a crisp **"Snow-White, Precision Blue & Brushed Metal"** editorial aesthetic, full **RU / EN bilingual toggle** (persisted in `localStorage`), interactive **Case Study Inspector Drawer**, **Project Configurator**, zero-API **Smart Assistant Widget**, **152-FZ / GDPR Cookie Banner**, and **JSON-LD SEO** schema.

---

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs static site to ./out
```

---

## 1. Edit Cases, Prices, Services & Reviews (No Admin Panel Needed)

All site content is cleanly typed inside `/data/`:

| File | What to edit |
| --- | --- |
| `data/cases.ts` | Live cases (`malinka-prazdnik.ru`, `галинатортик.рф`, `kolibri-achinsk.ru`) and **2 reserved upcoming/NDA slots** |
| `data/services.ts` | Services, "от / from" starting prices, timelines, and Bento layout |
| `data/reviews.ts` | Verified client reviews (Alina, Galina) + VK community link |
| `data/faqs.ts` | Process timeline steps & bilingual FAQ items |
| `data/site.ts` | Contacts (`@MKY82`, VK, WhatsApp `@seato_port`, email) & production URL |
| `data/translations.ts` | Complete RU / EN UI copy, chatbot answers, Privacy Policy (152-FZ) & Terms (Art. 437 RF) |

### Adding Case #4 or #5 in 30 Seconds
1. Open `data/cases.ts` and locate `upcoming-slot-04` or `upcoming-slot-05`.
2. Update `slug`, `brand`, `domain`, `href`, `niche`, `tagline`, `wasBefore`, `builtResult`, `deliverables`, and optional `review`.
3. Change `status: "upcoming"` → `status: "live"` and `featured: false` → `featured: true`.
4. Add the new URL to `public/sitemap.xml` and run `npm run build`.

---

## 2. Connect a Free Contact Form Endpoint or Telegram Handoff

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.ru
NEXT_PUBLIC_WEB3FORMS_KEY=
NEXT_PUBLIC_FORM_ENDPOINT=
NEXT_PUBLIC_YM_COUNTER_ID=
```

- **Option A — Zero-setup Telegram handoff (works out of the box):** When no endpoint key is set, submitting the form gracefully prompts the user to send their pre-filled brief directly to `@MKY82` on Telegram in one click.
- **Option B — Web3Forms (free tier):** Create an access key at [web3forms.com](https://web3forms.com) and set `NEXT_PUBLIC_WEB3FORMS_KEY`.
- **Option C — Formspree / custom webhook:** Set `NEXT_PUBLIC_FORM_ENDPOINT` to your HTTPS POST endpoint.
- **Yandex.Metrika (consent-gated):** Set `NEXT_PUBLIC_YM_COUNTER_ID` (digits only). The script only loads *after* the visitor explicitly clicks **Accept All** on the cookie banner.

---

## 3. Deploy to GitHub Pages or Vercel + Custom `.ru` Domain

### Deploy to Vercel (Recommended — Fastest Setup)
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial MKY Digital site"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
2. Import the repository at [vercel.com](https://vercel.com) — Next.js is auto-detected.
3. Add optional environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WEB3FORMS_KEY`, `NEXT_PUBLIC_YM_COUNTER_ID`) in **Project Settings → Environment Variables**.
4. Add your custom `.ru` domain under **Settings → Domains**.

### Deploy to GitHub Pages (Static Export `./out`)
1. Run `npm run build` — static files are exported to `./out` with `trailingSlash: true`.
2. Add a GitHub Actions workflow (`.github/workflows/deploy.yml`) running `npm ci && npm run build` and deploying `./out` with `actions/deploy-pages@v4`.
3. In **Repository Settings → Pages**, set Source to **GitHub Actions** and enter your custom `.ru` domain.

### DNS Records for a Custom `.ru` Domain (Reg.ru / Beget / Timeweb)

**For GitHub Pages:**
- `A` record `@` → `185.199.108.153`
- `A` record `@` → `185.199.109.153`
- `A` record `@` → `185.199.110.153`
- `A` record `@` → `185.199.111.153`
- `CNAME` record `www` → `<USERNAME>.github.io`

**For Vercel:**
- `A` record `@` → `76.76.21.21`
- `CNAME` record `www` → `cname.vercel-dns.com`

---

## 4. Security Hardening Notes

- **Zero `dangerouslySetInnerHTML`** across the entire codebase (including JSON-LD structured data).
- All external links include `rel="noopener noreferrer"`.
- Contact form includes a hidden honeypot anti-spam field and strict text sanitization (`lib/utils.ts`).
- **Recommended HTTP Security Headers** (configure at Cloudflare / Vercel / Nginx level for maximum protection — note that Next.js static export emits inline hydration scripts, so avoid a strict meta `script-src 'self'` without nonce support):
  ```http
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://mc.yandex.ru; connect-src 'self' https://api.web3forms.com https://mc.yandex.ru; frame-ancestors 'none'; base-uri 'self';
  ```

---

## License & Notice

All listed service rates prefixed with "от / from" are indicative and do not constitute a public offer under Article 437 of the Civil Code of the Russian Federation.
