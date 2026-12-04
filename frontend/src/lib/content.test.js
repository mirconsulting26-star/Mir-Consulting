import {
    CAPABILITIES,
    INDUSTRIES,
    INDUSTRY_HERO_IMAGES,
    SERVICES,
    SERVICE_OPTIONS,
} from "./content";
import de from "../locales/de.json";
import en from "../locales/en.json";
import es from "../locales/es.json";

test("CRM is the third service and is available for CMS relationships", () => {
    expect(SERVICES.map((service) => service.slug)).toEqual([
        "business-consulting",
        "analytics-bi",
        "crm-consulting",
        "it-consulting",
        "process-automation",
        "marketing-brand-growth",
        "ecommerce-online-sales",
        "digital-transformation",
    ]);
    expect(SERVICE_OPTIONS[2]).toEqual({
        slug: "crm-consulting",
        title: "CRM & Customer Operations",
    });
    expect(CAPABILITIES).toContain("CRM & Customer Operations");
});

test("CRM page copy is complete and aligned across supported languages", () => {
    const localeCopies = [en.crm, de.crm, es.crm];

    localeCopies.forEach((crm) => {
        expect(crm.title).toBeTruthy();
        expect(crm.tagline).toBeTruthy();
        expect(crm.summary).toBeTruthy();
        expect(crm.problems).toHaveLength(3);
        expect(crm.offerings).toHaveLength(6);
        expect(crm.outcomes).toHaveLength(3);
        expect(crm.industries).toHaveLength(8);
        expect(crm.seoTitle).toBeTruthy();
        expect(crm.seoDescription).toBeTruthy();
        expect(Object.values(crm.ui).every(Boolean)).toBe(true);
    });
    expect(en.services.eightPracticesHeading).toBeTruthy();
    expect(de.services.eightPracticesHeading).toBeTruthy();
    expect(es.services.eightPracticesHeading).toBeTruthy();
});

test("every industry preview has a defined hero image", () => {
    INDUSTRIES.forEach(({ slug }) => {
        expect(INDUSTRY_HERO_IMAGES[slug]).toMatch(/^https:\/\//);
    });
});
