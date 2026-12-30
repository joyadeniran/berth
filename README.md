# Berth Tech Agency

The public website for Berth Technologies at [www.berth.agency](https://www.berth.agency). The Next.js App Router renders the homepage and four campaign pages at build time. Vercel publishes the main branch.

## Local checks

Run `npm ci`, `npm run lint` and `npm run build`. Use `npm run dev` during development or `npm run start` after a build. The site needs no new environment variables.

## Content

- Edit campaigns, services, goals and social accounts in `lib/studio.ts`. Slugs feed the campaign routes and sitemap. Keep published slugs stable. Every new project needs a WebP image and a 1200 × 630 JPEG share card.
- The homepage links directly to work, services, about and contact. Existing why and industries anchors still resolve. Header, footer and project form are shared across routes.
- Berth’s 2026 company profile supplies the practice areas and campaign figures. The work pages label the measured event and describe possible follow-up tests. Daily averages use the published totals divided by the campaign duration.
- The wordmark, monogram and client marks are the original files. The runner and four editorial images in `public/studio` are generated illustrations for this website. They do not document the original campaigns. The architectural imagery is from Berth’s earlier website. Font licences sit next to their local webfonts.
- The 20-second showreel in `components/Reel.tsx` uses a local original instrumental and responsive text with a cue list in seconds. It loads on request. Test sound, seek, pause, replay, close and reduced motion after changing it. The opening highlights in `components/Hero.tsx` are manually controlled.

## Leads and measurement

`lib/contact.ts` holds the existing FormSubmit inbox alias and public email. Submissions happen in the browser. Only an accepted response displays confirmation. A failed request keeps the draft in the tab and shows a direct email option. For local tests intercept FormSubmit and mock both failure and success. A real submission sends a message to Berth.

GA4 retains the existing property. Events cover highlight changes, showreel start and completion, project shares, opening the brief and accepted leads. Their custom parameters use placement or project identifiers. Do not add the visitor’s contact fields or brief to analytics.

## Release checks

Check the hero on a compact phone and wide screen, follow every project link, use the keyboard to open and close the dialogs, verify the brief goal on project pages, test retry and verify page metadata, social cards and sitemap. Keep the previous Vercel production deployment available for rollback.
