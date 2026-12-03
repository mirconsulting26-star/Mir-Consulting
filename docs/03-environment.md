# 03 · Environment Variables

Production variables are managed in the Render Dashboard, not committed to the
repository. The backend is the existing `mir-consulting-back` service; the
repository Blueprint deploys the frontend only. Never paste secrets into chat
or commit real `.env` files.

## Backend — Render service Environment

| Key | Required for | Notes / where to get it |
| --- | --- | --- |
| `MONGO_URL` | API and CMS data | MongoDB Atlas → Database → Connect → Drivers. The active API is already returning database-backed public content. |
| `DB_NAME` | API and CMS data | `mir_consulting` for the current database. |
| `ADMIN_PASSWORD` | Admin login | Set a strong unique bootstrap password in Render. The database password takes precedence after admin setup. |
| `ADMIN_TOKEN` | Admin API | Set a stable, randomly generated secret in Render; do not rely on the code fallback across restarts. |
| `CORS_ORIGINS` | Browser API access | Include the exact website origin, `https://www.mirconsulting.publicvm.com`; do not use `*` in production. |
| `PUBLIC_BASE_URL` | Invoice and reset links | `https://www.mirconsulting.publicvm.com` for the current site. |
| `COMPANY_EMAIL` | Contact and invoice notifications | Use the mailbox that should receive leads and send invoices. |
| `SMTP_HOST` / `SMTP_PORT` | Email sending | Gmail defaults: `smtp.gmail.com` and `587`. |
| `SMTP_USER` | Email sending | Gmail account used to send mail; defaults to `COMPANY_EMAIL`. |
| `SMTP_APP_PASSWORD` | Email sending | Google App Password, not the normal account password. Required for contact and invoice email delivery. |
| `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH` | Optional media uploads | Only needed to upload CMS images to a GitHub repository. Use a fine-grained token limited to that repository. |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `ANTHROPIC_API_KEY` | Optional CMS auto-translation | Any one provider key enables the translation tool; not needed for the website's built-in EN/DE/ES copy. |

`MONGO_URL` and `DB_NAME` are read at backend startup. `ADMIN_PASSWORD` is used
to bootstrap the first admin account; changing it later does not overwrite the
password already stored in the database.

## Frontend — Render Static Site Environment

| Key | Value / purpose |
| --- | --- |
| `REACT_APP_BACKEND_URL` | `https://mir-consulting-back.onrender.com` — API origin; no trailing slash. The build also needs this live API to generate content sitemap entries. |
| `REACT_APP_SITE_URL` | `https://www.mirconsulting.publicvm.com` — canonical website origin. |
| `NODE_VERSION` | `20.18.0` |

These values are already in `render.yaml`. CRA embeds them at build time, so
redeploy the frontend after changing either URL. The backend CORS allowlist
must include the canonical website origin.

## Where to obtain the values

- **MongoDB connection string:** MongoDB Atlas → Database → Connect → Drivers.
- **Gmail App Password:** enable 2-Step Verification, then Google Account →
  Security → App Passwords. Store it only in Render's backend Environment.
- **Admin secrets:** generate a unique password and a long random token; store
  both only in Render's backend Environment.
- **GitHub token (optional):** GitHub Settings → Developer settings →
  Fine-grained personal access tokens. Grant only `Contents: Read and write`
  on the media repository.
- **LLM key (optional):** create a key in the selected provider dashboard
  (Google AI Studio, OpenAI, or Anthropic).

## Payments

Stripe Checkout is not present in the current code. Invoices use the manual
payment instructions configured in Admin → Site Settings; no Stripe key or
webhook is required for this workflow.
