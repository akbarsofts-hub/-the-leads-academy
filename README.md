# The Leads Academy — Cloudflare Website Starter

A Cloudflare Workers + Static Assets + D1 starter for The Leads Academy.

## Included
- Responsive public academy website
- Admin dashboard for academy profile, social links, courses, notices and admission records
- Public admission form
- D1 schema for settings, courses, notices and admissions
- Worker API with admin authorization placeholder
- Cloudflare deployment configuration

## Important security setup before going live
This starter intentionally does **not** ship with a hard-coded admin password.
Protect `/admin` and `/api/admin/*` using Cloudflare Access, restricting access to:
`akbarsofts@gmail.com`.

The Worker also checks the `Cf-Access-Jwt-Assertion` header is present on admin API calls.
For production, configure Cloudflare Access JWT validation (team domain + audience) in the Worker before accepting admin writes. Do not remove authentication checks or expose admin APIs publicly.

## Local setup
1. Install Node.js LTS.
2. Run `npm install`.
3. Create a D1 database and update `database_id` in `wrangler.toml`.
4. Apply schema: `npx wrangler d1 migrations apply leads-academy-db --local`.
5. Run: `npm run dev`.

## Cloudflare deployment
1. Create a Cloudflare account.
2. Create D1 database `leads-academy-db`.
3. Put its database ID in `wrangler.toml`.
4. Apply migration remotely:
   `npx wrangler d1 migrations apply leads-academy-db --remote`
5. Deploy:
   `npm run deploy`
6. In Cloudflare dashboard, configure Access to protect `/admin*` and `/api/admin/*`, allowing only `akbarsofts@gmail.com`.
7. Complete JWT signature/audience validation in `src/index.js` using your Access team domain and application AUD before enabling admin writes.
8. Add your domain when ready; EU.org domain approval and DNS compatibility are not guaranteed.

## Free-plan note
Cloudflare free limits apply and can change. This project is designed to start on free tiers, not to promise unlimited lifetime free hosting/storage. R2 is optional and should only be enabled if image/file uploads are added.

## WhatsApp
The form opens a WhatsApp message addressed to `03097153253`. The visitor must press Send. Automatic server-to-WhatsApp delivery requires WhatsApp Business Platform/API and may have separate costs.

## Supplied social links
Facebook, Instagram and TikTok are prefilled in `public/config.js`. YouTube is blank and can be added in Admin Settings.


Footer credit: `© 2026 The Leads Academy. All Rights Reserved. · Developed by AkbarSoft`.
