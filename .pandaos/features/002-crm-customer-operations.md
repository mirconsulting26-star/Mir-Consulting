# F-002: CRM & Customer Operations Service

## Status
Completed.

## Objective
Add CRM & Customer Operations as the third MIR Consulting service, reusing the existing static service data, service-detail template, visual system, CMS relationship tags, and SEO conventions. Keep public CRM copy as concise as the existing service pages and make its relevant public-facing text available in English, German, and Spanish.

## Scope and decisions
- Use the current service page structure from `frontend/src/pages/ServiceDetail.jsx`; do not introduce new sections absent from the existing template.
- Condense the long brief into a tagline, short summary, three problem statements, a focused list of offerings, three realistic outcomes, and relevant existing industry slugs.
- Do not add a backend service collection or CMS service CRUD. Existing services are code-managed in `frontend/src/lib/content.js`; existing `service_slugs` fields and `SERVICE_OPTIONS` already support CRM relationships.
- Do not claim certifications, partnerships, guaranteed outcomes, or a commercially available CRM product.
- Localize CRM-specific display copy and relevant CRM page labels/CTAs through the existing i18next dictionaries. Do not broaden this into a translation rewrite of unrelated pages.
- Keep the existing canonical URL and hreflang conventions; use `/services/crm-consulting` in page metadata and the static sitemap.
- Preserve Business Consulting and every existing service slug and relationship.

## Slices

```text
Slice 1: Add ordered CRM service data — independent
Slice 2: Surface CRM in existing entry points — depends on Slice 1
Slice 3: Localize CRM content and page chrome — depends on Slice 1
Slice 4: Add SEO/sitemap coverage and verify the feature — depends on Slices 1–3
```

## Tasks

### Slice 1 — Add ordered CRM service data
**Acceptance criterion:** The central `SERVICES` array contains eight entries with `crm-consulting` in index 2, while all existing service slugs remain unchanged.

- [x] Add a concise CRM entry after Analytics & Business Intelligence in `frontend/src/lib/content.js`, including suitable current industry slugs and a hero image using the existing image convention.
- [x] Add its existing-style icon mapping in `frontend/src/components/sections/ServicesPreview.jsx`.

### Slice 2 — Surface CRM in existing entry points
**Acceptance criterion:** The homepage, Services overview, footer, contact service selector, and existing CMS relationship selectors expose CRM in the requested third position where those lists represent the service catalog.

- [x] Update practice-count copy and home/about practice-area stat values in `frontend/src/components/sections/ServicesPreview.jsx`, `frontend/src/pages/Services.jsx`, `frontend/src/pages/Home.jsx`, and `frontend/src/pages/About.jsx`.
- [x] Add the CRM contact-form option and footer service link in `frontend/src/pages/Contact.jsx` and `frontend/src/components/layout/Footer.jsx`.
- [x] Verify `SERVICE_OPTIONS` and existing post/case-study/video/team selectors inherit the new service from the central array without schema or API changes.

### Slice 3 — Localize CRM content and page chrome
**Acceptance criterion:** Switching language to EN, DE, or ES shows translated CRM title, summary, detail content, relevant service-page labels/CTAs, and CRM contact option without changing the existing service layout.

- [x] Add professional CRM translations to `frontend/src/locales/en.json`, `frontend/src/locales/de.json`, and `frontend/src/locales/es.json`.
- [x] Render the CRM-specific translations in `frontend/src/pages/ServiceDetail.jsx`, `frontend/src/pages/Services.jsx`, `frontend/src/components/sections/ServicesPreview.jsx`, `frontend/src/pages/Contact.jsx`, and `frontend/src/components/layout/Footer.jsx`, retaining current English content for other services.

### Slice 4 — SEO, sitemap, and verification
**Acceptance criterion:** `/services/crm-consulting` renders through the existing route with localized unique title/description, canonical metadata consistent with the site's convention, a sitemap entry, and passing targeted checks/build.

- [x] Confirm the existing parameterized service route serves the new slug; do not add a duplicate route or template.
- [x] Add `/services/crm-consulting` to `frontend/public/sitemap.xml`.
- [x] Add focused coverage for service ordering and relationship-option inclusion in the existing frontend test setup.
- [x] Run focused tests and a frontend production build; report any sitemap-generation limitation separately if the build-time backend is unavailable.

## Checkpoint gates
- **Gate 0:** Existing service data, related-work selectors, detail template, localization, and sitemap behavior are understood.
- **Gate 1:** CRM is third in central service data and appears in current dynamic service lists.
- **Gate 2:** CRM content renders in all three languages within the existing detail template.
- **Gate Final:** Focused tests and the complete frontend production build pass with the configured live backend; generated sitemap includes the CRM route and existing service slugs and associations remain unchanged.

## Risks

| Risk | Impact | Likelihood | Mitigation |
|---|---|---:|---|
| Current services are static, despite the brief's conditional CMS request. | A new backend service system would duplicate the existing architecture and risk data incompatibility. | Medium | Reuse the central service array and the existing dynamic relationship options; no schema migration. |
| Only CRM content is being localized while most current service copy is English-only. | A global localization rewrite could change unrelated pages and exceed the requested scope. | Medium | Add CRM-scoped translation keys and preserve all existing service copy and layout. |
| The production sitemap script fetches live backend content during the build. | Build validation may fail when the API is unavailable even if the frontend compiles. | Medium | Run focused frontend build/test commands and distinguish API-dependent sitemap failure from application compilation. |
| Existing service-order numbers and homepage layouts assume seven services. | Stale counts or grid indices could misrepresent the catalog. | Medium | Update directly related counts and rely on the current responsive grid's wrapping behavior. |

## Anti-rationalization check
- CRM will not be appended and deferred to later: third position is an acceptance criterion.
- The service will not gain bespoke page architecture: its content will use the shared service template.
- Translation will not be deferred: all three CRM locales are part of the feature gate.
- Backend models will not be added speculatively: existing service relations are slug lists and need no migration.
- Verification is part of the final slice, not a post-implementation follow-up.

## Next stage
The approved implementation reuses the existing service-detail template and visual system; no redesign was introduced. Implementation and verification are complete.
