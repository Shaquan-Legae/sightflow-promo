# SightFlow Website Requirements

## Conversion goal

The public website exists to turn South African optometry practice owners into booked demos. All five primary pages end with a Book a demo CTA. Copy leads with outcomes and Rand estimates, not AI features.

## Pages

- `/` Home: hero built on the optometrist’s question “Which is better, 1 or 2?”, four revenue leaks that count up in view, three steps, the yearly value line by line, ROI teaser, the SightFlow video, trust points, final CTA.
- `/how-it-works`: one booking followed from WhatsApp to the calendar to the front desk, eight features in three chapters, and setup in about a week.
- `/roi`: live calculator with exact PRD formulas, transparent assumptions, report capture, and demo CTA.
- `/pricing`: configurable pricing, setup fee, terms, inclusions, ROI comparison, and FAQ.
- `/book-demo`: 15-minute demo, lead form, GoHighLevel calendar (shown once its link is set), WhatsApp/phone alternatives, and what-happens-next steps.
- `/privacy`, `/terms`, `/cookies`: editable South African legal templates for Nexus Solution.

## Commercial settings

- Single branch: R2,500/month.
- Each extra branch: R1,800/month.
- Groups of 5+ branches: Contact us.
- Once-off setup: R5,000.
- Month to month, 30 days notice, all prices excluding VAT.
- Pricing and integrations live in `src/config.ts` and environment variables.

## Data and integrations

Demo and ROI forms POST to the server, which writes to `leads` or `roi_reports` in a separate Supabase project using public-insert-compatible credentials. After the Supabase write, demo leads are posted to a GoHighLevel webhook. Resend sends ROI reports and confirmation/alert email when configured. WhatsApp owner alerts use a configurable webhook adapter and the included Supabase Edge Function template.

Every lead captures source page, UTM fields, timestamp, and the requested form fields. The Try it on WhatsApp CTA is hidden when the demo WhatsApp number is empty; the floating business WhatsApp button uses the business number.

## ROI formulas

`noShows = min(0.05, currentNoShowRate) × P × V × 12` (the 5% uplift is capped at current no-show rate).

`returning = 0.05 × 12P × V + (1/3 × 0.05 × 12P) × R3,500`.

`reputation = 0.01 × T`; `collections = 3 × B × 12`; `staff = 2 × 22 × 12 × H`.

P is patients/month, V average visit value, T yearly turnover, B average outstanding balance, H staff cost/hour. All money outputs are estimates, not guarantees.

The typical practice shown across the site uses P 300, V R700, T R3,000,000, B R1,750, H R90 and a 6% no-show rate. That gives R602,520 a year, the same figures as the promo video. Change them in `typicalRoiInputs` in `src/lib/calculations.ts`.

## Design, imagery and motion

Use only the approved colour palette. It lives as tokens at the top of `src/styles.css`. No gradients and no extra accent colours. Status wording is always `#14264A`; only the background behind it changes.

Imagery is optometry photography: a trial frame, a slit lamp, a consultation and frames on a shelf. There are no 3D scenes.

Numbers in cards count up when they scroll into view. Other motion explains a change: the lens flip in the hero, and the booking that travels between views on How it works. All of it stops when the visitor prefers reduced motion.

The promo video is `public/video/promo.mp4`. It loads only when someone presses play. Replace the file, or set `VITE_PROMOTIONAL_VIDEO_URL` to an MP4, YouTube or Vimeo link.

Keep the 2.5-second LCP target.

## Analytics and consent

After cookie consent only, load GA4 and Meta Pixel and track `book_demo_click`, `demo_booked`, `roi_calculated`, `roi_report_sent`, `whatsapp_click`, and `video_play`.
