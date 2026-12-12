# SightFlow Promotional Website Architecture

## Product architecture

SightFlow is a five-page React and TypeScript marketing site with a small Express runtime. The browser submits demo and ROI leads to `/api/leads` and `/api/roi-report`; the server inserts through the separate Supabase website project, then hands off to GoHighLevel and Resend when credentials are present. A deployable Supabase Edge Function template is included under `supabase/functions/lead-alert` for the one-minute owner alert path.

The front end is a Vite SPA with React Router. Content and commercial decisions live in `src/config.ts`, so pricing, calendar URL, phone numbers, video URL, and legal placeholders can change without touching components. `public/manus-routes.json`, `sitemap.xml`, and `robots.txt` are committed route and SEO foundations.

## Design direction

The idea comes from the eye test. An optometrist flips a lens and asks “Which is better, 1 or 2?”, and the site asks the same question about a normal morning and a morning with SightFlow.

- **Signature:** money drawn to scale. In the yearly breakdown, the ROI result and the price comparison, the area of each figure matches its amount, so the page reads like a letter chart.
- **Hero:** lens 1 shows a soft photo and a morning with gaps. Lens 2 sharpens the photo through the trial frame’s own lenses and fills the morning.
- **Colour:** the approved palette only, as tokens at the top of `src/styles.css`. No gradients. Status wording is always `#14264A`.
- **Type:** Inter, self-hosted with optical sizes, in weights 400 to 600. Figures use tabular numerals.
- **Shape:** square cards and photos, round buttons and lenses. The logo is two overlapping lenses.
- **Layout:** a 1240px container, with breakpoints at 1199, 999 and 679px.
- **Motion:** `src/components/Numbers.tsx` counts numbers up in view and rolls them when inputs change. `BookingStory.tsx` moves one booking between three views. Everything respects `prefers-reduced-motion`.
- **Voice:** plain South African English, short sentences, and estimates stated as estimates.

## Performance and accessibility

The site ships no 3D code. Photos are WebP in two sizes, the font is preloaded, and the 23.5 MB video is requested only when someone presses play. Analytics scripts wait for consent. All primary actions are normal links, buttons and form fields.
