# KM Developers website

Marketing site for KM Developers (kmdevelopers.com): the home page, plus one page for each of the 21 projects and each of the 4 partners.

Built with Next.js 16 (App Router, Cache Components), TypeScript and Tailwind CSS 4. Every page is prerendered as static HTML. The only server code is `POST /api/enquiry`, which checks reCAPTCHA and forwards enquiries to a Google Apps Script.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Where things live

| Path | What it holds |
| --- | --- |
| `lib/site.ts` | All home-page copy: hero, about, stats, journey, services, trust, founders, testimonials, contact details, disclaimer |
| `lib/projects.ts` | The project portfolio (name, location, market, status, image, gallery, description) and helpers |
| `lib/partners.ts` | The partners, in order of rank: name, role, photo, profile text, quote and search description |
| `lib/seo.ts` | Shared page metadata (title, description, keywords, social cards) and structured data |
| `lib/copy.ts` | Section intros and calls to action not covered by `site.ts` |
| `lib/contact.ts` | Phone, WhatsApp and map links; Indian mobile number check |
| `components/sections/` | Home-page sections, in page order in `app/page.tsx` |
| `app/projects/[slug]/page.tsx` | Project detail page (prerendered for every project) |
| `app/partners/[slug]/page.tsx` | Partner profile page (prerendered for every partner) |
| `app/api/enquiry/route.ts` | Enquiry endpoint |
| `google-apps-script/Code.gs` | Apps Script that saves enquiries to a Google Sheet and emails the team |
| `public/images/` | Every image from the original site, at the same paths |

### Add or update a project

1. Put the image in `public/images/projects/<slug>.jpg`. Use 1000×1237 for ongoing renders and 1000×740 for completed photos.
2. Add an entry to `projects` in `lib/projects.ts`. `status` is `"ongoing"` or `"completed"`. `featured: true` puts it in the landmark carousel.
3. Ongoing projects appear automatically in the enquiry form's "Interested in" list and in the footer.

## Enquiry form → Google Sheet + email

The browser sends the form to `/api/enquiry`. That route:

1. ignores the submission if the hidden honeypot field is filled in;
2. checks the name, the Indian mobile number and the email;
3. verifies the reCAPTCHA v3 token (score ≥ 0.5, action `enquiry`) when `RECAPTCHA_SECRET_KEY` is set;
4. posts the enquiry, with `GOOGLE_SCRIPT_SECRET`, to `GOOGLE_SCRIPT_URL`.

The Apps Script then appends a row to the **KM Website Enquiry Form** sheet and emails `NOTIFY_EMAILS`.

### Set up the Apps Script

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the editor contents with `google-apps-script/Code.gs`. Set `NOTIFY_EMAILS` to the addresses that should receive enquiries.
3. Open **Project Settings → Script properties** and add `SHARED_SECRET`. Use the same value as `GOOGLE_SCRIPT_SECRET`.
4. Choose **Deploy → New deployment → Web app**, with *Execute as: Me* and *Who has access: Anyone*. Approve the permissions.
5. Copy the web app URL into `GOOGLE_SCRIPT_URL`. Opening that URL in a browser should return `{"ok":true,...}`.

After you edit `Code.gs`, deploy a new version (**Deploy → Manage deployments → Edit → New version**). Otherwise the old code keeps running.

### reCAPTCHA

Create a **reCAPTCHA v3** site at https://www.google.com/recaptcha/admin and add your domains, including `localhost` for testing. Put the keys in `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and `RECAPTCHA_SECRET_KEY`. The forms show Google's required notice, so the floating badge is hidden.

## Environment variables

| Name | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, social cards, sitemap |
| `GOOGLE_SCRIPT_URL` | Apps Script web app URL (server only) |
| `GOOGLE_SCRIPT_SECRET` | Must match the script's `SHARED_SECRET` property (server only) |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v3 site key (browser) |
| `RECAPTCHA_SECRET_KEY` | reCAPTCHA v3 secret (server only) |

## Deploying

The pages are static, but the enquiry endpoint runs on the server, so deploy to a host that runs Next.js (Vercel, or `npm start` on Node 20+). A pure static export (`output: "export"`) would drop the form endpoint. Set the environment variables on the host.
