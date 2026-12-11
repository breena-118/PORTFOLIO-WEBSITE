# Update validation — 11 December 2026

- Updated source builds successfully, syntax/config checks pass, and all 12 automated tests pass.
- New project pages, link and demo screenshot assets are included. Drift&Drafts artwork is an illustration; no screenshot supplied. The external Netlify URL was supplied by the user but could not be independently opened during this update.
- Browser navigation to the local preview was blocked by the environment, so new responsive visual browser QA is not confirmed.
- No GitHub changes or Vercel deployment were performed for this update. Existing live site was checked and still showed the prior version.

## Previous validation (original portfolio)

# Validation — 11 October 2026

## Automated checks

- `npm ci`: successful; no external dependencies are required.
- `npm run build`: successful; 12 complete HTML pages and local assets generated.
- `npm run check`: JavaScript syntax and configuration passed.
- `npm test`: all 12 tests passed, including every published page, project detail routes, internal links, local anchors, duplicate IDs, labelled inputs, image/script assets, API behavior and the 404 route.
- Resume endpoint: HTTP 200, `application/pdf`, and bytes equal to the supplied original PDF.
- Contact API tests: no success is reported without provider acknowledgement; unconfigured delivery returns 503. The public UI uses direct contact links and does not submit messages.

## Browser checks

Desktop Chrome at 1348px and responsive browser frames at 320px, 390px and 768px were inspected, including screenshots of home, projects, a project detail page, toolkit, photographs and contact. Tested layouts had no horizontal overflow. The responsive frames use the production page markup and styles; they are temporary QA files excluded from the delivered build.

Verified:

- Light/dark switching, correct toggle labels and preference retained after reload.
- Mobile navigation expansion, focus on the first link, Tab progression, Escape and focus restoration, plus menu closing after anchor selection.
- Skip-to-content keyboard focus and clear visible focus styles.
- Anchor navigation and dedicated project pages.
- Project category filters, search, visible counts and a genuine no-results state.
- Email copy success and real `mailto:`/social-link targets. No test messages were sent.
- All four selected photos loaded successfully; local responsive image variants are included.
- Core content and mobile navigation remain usable with JavaScript disabled.
- Reduced-motion rules disable animation, transitions and smooth scrolling; entrance animation never hides content.
- No website-origin console errors were observed. Browser-extension metadata errors were excluded.

The cloud browser's file-saving helpers timed out on the resume download. Its actual HTTP response, MIME type, download link and original PDF bytes were verified separately. Separate certificate files were not supplied, so there are no certificate downloads to test. Project details use dedicated pages rather than dialogs.

## Publication status

The completed website is built and ready to deploy. Vercel showed a sign-in page, so no authenticated deployment was available and it has not been published to Vercel.

Automatic approval review blocked publishing a personal photograph to the public GitHub repository. The finished source package includes all authorised website assets locally; updating the public repository with those photos and the original resume requires the user's explicit approval. No branch was updated with an incomplete website.

## V3 verification
13 project pages, 18 generated HTML pages. Syntax, build and 12 automated tests passed, including all internal page links, image assets and résumé. External social accounts not independently authenticated.
