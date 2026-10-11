# Breena — Portfolio Website

A complete, responsive portfolio with an editorial layout, scroll reveals, reading progress, a searchable project collection, an About page and a dedicated Contact page. The public content uses confirmed profile facts and three actual public repositories. No resume or portfolio document is distributed.

## Run locally

Requires Node.js 22 or newer. There are no external runtime dependencies.

```bash
npm ci
npm run build
npm start
```

Open `http://localhost:3000`. For development, run `npm run dev`. The server builds the pages automatically when `dist/` is absent. After editing page content or CSS, run `npm run build` and reload the page.

```bash
npm run check
npm test
```

## Personalise the content

- `site.config.js`: name, bio, learning areas, confirmed work email and social links.
- `content/projects.js`: selected project descriptions, source links and technology tags.
- `scripts/build.mjs`: page layout and markup.
- `public/styles.css` and `public/app.js`: responsive appearance and interactions.

A professional photo, resume contents, work email, LinkedIn link and Instagram link were not supplied. The site uses a typographic monogram, omits unknown social links and does not publish the GitHub account email as a work email. Add only confirmed details. The `photo` field is reserved for a future portrait; the current hero uses the monogram.

## API routes

- `GET /api/projects`: selected public repository metadata from GitHub. Results are cached for 15 minutes; verified local project content remains available when GitHub fails or is rate-limited.
- `GET /api/profile`: confirmed public social links, work email and contact availability. No API keys are returned.
- `POST /api/contact`: validates message data and sends email through Resend. Returns success only after the provider acknowledges the send request. This is acceptance for delivery, not a claim that the email reached the recipient's inbox.

The contact endpoint checks request origin when supplied, uses a honeypot and applies a bounded per-instance rate limit. A serverless deployment can have multiple instances, so a shared rate-limit service is appropriate if the form receives sustained abuse.

## Activate email contact

Copy `.env.example` to `.env` locally, or add the variables in Vercel's project settings:

| Variable | Purpose |
| --- | --- |
| `CONTACT_EMAIL` | The actual work inbox displayed on the site and used for enquiries. |
| `CONTACT_FROM` | A verified sender address authorised by your Resend account. |
| `RESEND_API_KEY` | Server-side email-service credential. |
| `LINKEDIN_URL` | Optional confirmed LinkedIn profile URL. |
| `INSTAGRAM_URL` | Optional confirmed Instagram profile URL. |
| `GITHUB_TOKEN` | Optional server-side token to increase GitHub API limits. |

With only a work email configured, the form opens an email draft in the visitor's mail app. With the sender and Resend credential configured too, the form sends through the server endpoint. With no work email, direct profile links remain available and the form does not pretend to send messages. Local `.env` files are ignored by Git.

## Deploy on Vercel

Import `breena-118/PORTFOLIO-WEBSITE` into your Vercel account and choose `main` as the production branch. The committed `vercel.json` defines installation, build and output settings:

- Framework preset: Other
- Install: `npm ci`
- Build: `npm run build`
- Output: `dist`
- Server endpoints: `api/*.js`

Add the contact variables when available, then deploy. The website can be deployed without them; profile contact links still work. No Vercel token, account linkage or deployment URL is assumed by this project.

## Verified content sources

- T-Rex Runner: `breena-118/Trex-Game`, `sketch.js`
- Treasure Collector: `breena-118/Collecting-Treasure-Game`, `sketch.js`
- Hello App: `breena-118/hello-app`, `HelloApp.java` and `README.md`

The stylised project illustrations are visual representations, not screenshots or claims of hosted live demos.
