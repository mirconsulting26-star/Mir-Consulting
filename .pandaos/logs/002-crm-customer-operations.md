# F-002 Implementation Log

## Current status
Completed.

## Reconnaissance
- Services are defined in `frontend/src/lib/content.js`, ordered once and reused by the Services overview, home service cards, and generated CMS relationship options.
- Individual service pages use the shared `ServiceDetail.jsx` template and existing `SERVICES` data.
- Admin content relationship selectors already use `SERVICE_OPTIONS`; backend models store service slugs, so no database migration is needed.
- CRM does require explicit updates to manually maintained contact options, practice-count copy, translations, sitemap, and footer service links.
- The reference service detail template has no technology, methodology, benefits, or FAQ sections; the implementation will not add these new page sections.

## Decisions
- Keep the service description concise and aligned with existing data fields and page hierarchy.
- Localize the CRM experience only, leaving unrelated service copy and shared design untouched.
- Preserve current URL/canonical conventions and use the proposed slug `crm-consulting`.
- Use a concise eight-practice headline and keep the longer practice-count description in the homepage services introduction.
- Point service-list structured data at each existing `/services/{slug}` detail route rather than a nonexistent fragment anchor.

## Implementation
- Added CRM & Customer Operations as service three, with concise service copy, relevant industry tags, an existing-style hero image, and a matching card icon.
- Reused the current service-detail layout and made CRM content and CRM-specific labels/CTAs available in English, German, and Spanish.
- Added CRM to the home services grid, services overview, footer, contact selector, central CMS relationship options, and static sitemap. Existing CMS relationship fields already store service slugs, so no backend schema change was needed.
- Updated the displayed practice count to eight and used the actual service detail URLs in the overview structured data.
- Added focused coverage for service ordering, CMS option exposure, locale content completeness, and translated practice headings.

## Verification
- `yarn test --watchAll=false --runInBand src/lib/content.test.js` — passed (2 tests).
- `yarn build` — passed with `REACT_APP_BACKEND_URL=https://mir-consulting-back.onrender.com` and `REACT_APP_SITE_URL=https://www.mirconsulting.publicvm.com`; generated 33 sitemap URLs including CRM, 8 posts, and 1 team entry.
- `git diff --check` — passed.
- Case-study and video collections currently return no public sitemap URLs. This is content-dependent and does not block the service page.
