# MGRK Tour & Travels — landing page

Single-page marketing site for a hotel-booking service that arranges group stays
and venues for events (weddings, corporate offsites, conferences, pilgrimages,
school trips, family reunions).

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript
- Tailwind CSS v4
- shadcn/ui (current Base UI–based registry) — button, card, input, label,
  textarea, select, accordion, badge, separator, sheet
- lucide-react icons

## Run

```bash
npm run dev
```

```bash
npm run build && npm start
```

## Layout

- `src/app/page.tsx` — all page sections (hero, stats, event types, why-us,
  destinations, process, testimonials, FAQ, enquiry, footer) with their content
  held in arrays at the top of the file.
- `src/components/site/site-header.tsx` — sticky header; `Sheet` drawer nav below `md`.
- `src/components/site/enquiry-form.tsx` — the lead form, used twice (hero and
  the contact section) with unique field ids per instance.
- `src/app/globals.css` — brand tokens (teal primary, gold accent) appended
  after the shadcn defaults, for light and dark.

## Enquiry email

The form posts to `src/app/api/enquiry/route.ts`, which emails the enquiry to
**mgrktravels@gmail.com** over SMTP via nodemailer.

1. Copy `.env.example` to `.env.local`.
2. Generate a Gmail **App Password** (Google Account → Security → 2-Step
   Verification → App passwords) for mgrktravels@gmail.com and put it in
   `SMTP_PASS`. The normal account password will not work.
3. Restart the dev server.

`.env.local` is git-ignored — never commit the app password. On Vercel or any
other host, set the same four `SMTP_*` variables (plus `ENQUIRY_TO`) as
environment variables.

Without those variables the route returns a 503 and the form shows "Email is not
configured on the server yet. Please call us instead." — tested, along with the
success path and SMTP failure path, against a local SMTP listener.

If Gmail SMTP ever gets throttled, swap the transport for Resend/Postmark/SES —
only `createTransport` in the route changes.

## Notes

- Contact details are real: **+91 94158 81040** and **mgrktravels@gmail.com**.
- Copy is written for a newly launched business: no invented years in business,
  event counts, partner-hotel counts or customer testimonials. The stats strip
  states service promises (24-hour quotes, no booking fee) rather than a track
  record. Keep it that way until there are real numbers and real reviews.
