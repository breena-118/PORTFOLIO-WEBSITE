# Breena — a personal portfolio

A complete, Vercel-ready portfolio for **Breena B J**, built around the supplied pink-shirt portrait and 2026 resume. Includes an editorial home page, About and Contact pages, seven project detail pages, a searchable project collection, the real resume download and a custom 404 page.

The existing dependency-free Node.js stack is preserved. Reusable components generate static HTML; small JavaScript enhancements add a saved light/dark theme, responsive navigation, project filtering and email copying. Core content, links and downloads work without JavaScript. No external fonts, image hosts, analytics or client-side credentials are required.

## Run locally

Use Node.js 22 or newer:

```bash
npm ci
npm run build
npm start
```

Open `http://localhost:3000`. `npm run dev` restarts the server when imported JavaScript changes. After editing content, components or assets, run `npm run build` and reload. The server builds automatically when `dist/` is absent. A custom port is supported with `npm run dev -- --port 4173`.

```bash
npm run check
npm test
```

## Deploy on Vercel

1. Commit this complete source package to **breena-118/PORTFOLIO-WEBSITE** first if it has not yet been published there. Then choose **Add New → Project** in Vercel and import that repository.
2. Use branch **main**, root **./**, framework **Other**, install **npm ci**, build **npm run build**, output **dist**. These settings are committed in `vercel.json`.
3. Click **Deploy**. No environment variables are needed for the website or direct contact links.
4. After attaching a custom domain, optionally set `SITE_URL` to its full HTTPS origin and redeploy. Otherwise Vercel's production-domain environment variable supplies canonical URLs, an absolute social image URL, sitemap and robots.txt automatically.

Alternatively, deploy directly from the extracted source directory without GitHub:

```bash
npm ci
npm run build
npx vercel --prod
```

Sign in when the Vercel CLI requests it, select your account and follow the project setup prompts. The committed configuration supplies the build settings.

The repository contains no credentials, deployment tokens or assumed live URL. A local build does not publish the website.

## Edit the portfolio

| File or folder | Purpose |
| --- | --- |
| `content/portfolio.js` | Profile, contacts, skills, projects, education, community, recognitions and photo captions. |
| `components/` | Reusable layout, sections, cards, original illustrations and detail templates. |
| `public/styles.css` | Responsive layout, colour tokens, dark theme and reduced motion. |
| `public/app.js`, `public/theme.js` | Progressive enhancements and early theme selection. |
| `public/images/` | Local WebP photos in 480px/960px variants, sharing image and Apple icon. |
| `public/downloads/Breena-B-J-Resume.pdf` | The actual supplied resume. Replace this file to update the download. |
| `scripts/build.mjs` | Page generation, metadata and sitemap. |
| `api/`, `lib/` | Preserved optional serverless APIs. |

Add an item to `allProjects` to generate its card and detail page automatically. `url` and `source` are optional verified repository/implementation links; unknown links are omitted. Project artwork is original SVG, visibly labelled as illustration. No hosted live demo is implied.

To replace the portrait, replace `breena-portrait-480.webp` and `breena-portrait-960.webp`, then update the sharing card. Images have descriptive alt text, explicit dimensions and lazy loading except for the hero.

## Contact and optional APIs

The UI uses a real `mailto:` link to **breenabernad.work@gmail.com**, plus GitHub, Instagram and LinkedIn. There is no contact form or misleading sent-message confirmation. Email copying reports success only after clipboard access succeeds; otherwise it offers a manual fallback.

Preserved APIs:

- `GET /api/projects`: three verified public repositories with cached/local fallback data.
- `GET /api/profile`: confirmed public contact links, without secrets.
- `POST /api/contact`: optional Resend delivery. The current UI does not call it; it returns unavailable unless configured.

If adding a form later, configure `CONTACT_EMAIL`, `CONTACT_FROM` and `RESEND_API_KEY` server-side. The sender must be verified with Resend. Provider acceptance is not a guarantee of inbox delivery. Optional `GITHUB_TOKEN` improves API rate limits. See `.env.example`; never commit real secrets.

## Content and checks

`CONTENT_SOURCES.md` records attachments, verified repositories and omissions. Separate certificate files and further source/demo links were not supplied, so no such links were fabricated. `QA.md` records build, route, responsive and interaction checks. Essential content is always visible; reduced-motion preferences disable animation. Navigation supports keyboard use, Escape, clear focus and accurate expanded states.
