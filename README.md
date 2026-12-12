# SightFlow promotional website

This is the React, TypeScript and Tailwind marketing site for SightFlow, the WhatsApp assistant for South African optometry practices. It is designed around one conversion: a practice owner booking a demo.

## Run locally

Copy `.env.example` to `.env`, add the values you have, then run `pnpm install --ignore-scripts` and `pnpm dev`. The Vite/Express server runs on port 3000. The managed Preview uses the same command through the Webdev runtime.

The site runs without credentials, but the forms then save nothing: visitors see a thank-you message and the server logs a warning each time. Once `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set, form submissions write to Supabase first. The GoHighLevel webhook, Resend report delivery, owner email alert and WhatsApp alert then run when their corresponding environment variables are set.

## Supabase setup

Use a separate Supabase project for the website. Run `supabase/schema.sql` in that project. It creates `leads` and `roi_reports` with public insert-only RLS policies. The site never asks for a service-role key in the browser.

For the one-minute owner alert path, deploy `supabase/functions/lead-alert/index.ts` as a Supabase Edge Function and add its Resend and WhatsApp webhook secrets. The Express route also sends the configured alerts as a development and managed-host fallback after the Supabase insert.

## Configurable launch values

Commercial values are in `src/config.ts`. Public integrations and placeholders are environment-driven: GoHighLevel calendar embed, demo WhatsApp number, business phone, promotional video URL, analytics IDs, Resend, Supabase, GoHighLevel webhook, and Nexus Solution legal details. The Try it on WhatsApp CTA and floating business WhatsApp button stay hidden until their respective numbers are populated.

## Assets and launch checklist

The photos in `public/images` are free stock photos from Pexels; `docs/design/site-2026-12-12/README.md` lists each source. The social share image is `public/og-image.jpg` and the app icon is `public/icon.png`. The promo video is `public/video/promo.mp4`; replace the file, or set `VITE_PROMOTIONAL_VIDEO_URL` to a YouTube, Vimeo or MP4 link. Review the POPIA privacy, terms and cookie templates with the responsible party details before launch. Add the domain through the hosting provider and verify the final GoHighLevel calendar URL.

Vercel is the prepared hosting target in `vercel.json` because it supports the Vite front end, the project server path and custom domains without changing the React app. The current managed Preview remains the review environment; no public deployment is enabled by this project setup.
