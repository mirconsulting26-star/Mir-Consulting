# 10 · Deployment Checklist

The current Render topology uses the existing API at
`https://mir-consulting-back.onrender.com` and the frontend Static Site described
by [`render.yaml`](../render.yaml). The Blueprint intentionally does not create
a second backend. See [`RENDER_DEPLOY.md`](../RENDER_DEPLOY.md) for the hosting
steps and [`03-environment.md`](./03-environment.md) for variable sources.

## Pre-deploy

- Confirm the intended public origin is `https://www.mirconsulting.publicvm.com`.
  If changing domains, update frontend `REACT_APP_SITE_URL`, backend
  `PUBLIC_BASE_URL`, backend `CORS_ORIGINS`, `robots.txt`, and sitemap origins.
- Confirm the existing API is healthy at `/api/health`, serves its public
  content endpoints, and allows the website origin through CORS.
- In Render's backend Environment, confirm `MONGO_URL`, `DB_NAME`,
  `ADMIN_PASSWORD`, `ADMIN_TOKEN`, `COMPANY_EMAIL`, `CORS_ORIGINS`, and
  `PUBLIC_BASE_URL` are set. Configure SMTP variables if contact and invoice
  email delivery is required.
- Optional: configure a GitHub token/repository for CMS media uploads and an
  LLM provider key for CMS auto-translation.
- `yarn build` generates the production sitemap from the live API. Keep the
  API awake and reachable during the frontend build; a failed fetch should
  fail the build rather than publish an incomplete sitemap.
- The current public API has published posts and team data. Publish case
  studies or videos in the CMS if those pages should contain entries at launch.

## Deploy

1. Push the reviewed changes to the Git branch connected to the Render Static
   Site.
2. Deploy the frontend from Render. Do not provision another backend service
   unless intentionally replacing the existing API and migrating its data.
3. Keep secrets in Render's Environment settings; never put them in the repo
   or chat.

## Post-deploy smoke checks

- Open the public homepage, `/services/crm-consulting`, and the contact page;
  verify the CRM service is visible and language switching works.
- Check `/sitemap.xml` returns XML and contains
  `https://www.mirconsulting.publicvm.com/services/crm-consulting`.
- Check `/robots.txt` points to the canonical sitemap and keeps admin routes
  disallowed.
- Log in to `/admin` and confirm published content loads.
- Submit a contact form using an authorized test address and confirm the lead
  is stored and the notification email arrives.
- If invoices will be used, configure payment instructions in Admin → Site
  Settings and test invoice email/PDF delivery. The current workflow uses
  manual payment confirmation; Stripe Checkout is not implemented.

## Rollback

Use the Render dashboard's deploy history to roll back the frontend. The backend
and database are separate services; do not roll them back as part of a frontend
rollback unless the change specifically requires it.
