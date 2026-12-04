import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';
import { filterApiTestData as data } from '../../../src/data/filter-api-test-data';
import type { FilterParams } from '../../../src/services/filter-api';
import { reportFilterSearch } from './filter-api-reporting';

test('Filter Panel: Browse Professionals API workflow', async ({ filterApi }) => {
    let params: FilterParams = {};
    let defaultIds: unknown[] = [];
    const steps: Array<{ name: string; add: FilterParams }> = [
        { name: 'default search', add: {} },
        { name: 'keyword', add: { q: data.keywords } },
        { name: 'parent category', add: { parent_category_id: data.parentCategoryId } },
        { name: 'minimum rating', add: { minRating: data.minRating } },
        { name: 'coordinates', add: { lat: data.lat, lng: data.lng } },
        { name: 'radius', add: { radius_km: data.radiusKm } },
        { name: 'currency and combined filters', add: { preferred_currency: data.preferredCurrency } },
        { name: 'reset all optional filters', add: {} },
    ];
    for (const [index, step] of steps.entries()) {
        await test.step(step.name, async () => {
            const isReset = index === steps.length - 1;
            params = isReset ? {} : { ...params, ...step.add };
            const { body: results } = await reportFilterSearch(filterApi, step.name, params);
            await test.step('Verify result structure and active filters', () => {
                expect(Array.isArray(results)).toBe(true);
                if (index === 0) {
                    expect(results.length).toBeGreaterThan(0);
                    defaultIds = results.map((p: { id: unknown }) => p.id);
                }
                if (index === 1) {
                    expect(results.length).toBeGreaterThan(0);
                }
                for (const professional of results) {
                    expect(professional.id).toBeDefined();
                    expect(typeof professional.category).toBe('string');
                    expect(typeof professional.subcategory).toBe('string');
                    if (params.q !== undefined) {
                        const searchable = [
                            professional.name,
                            professional.category,
                            professional.subcategory,
                            professional.service_pairs,
                            ...(Array.isArray(professional.service_options) ? professional.service_options : []),
                        ]
                            .filter((value): value is string => typeof value === 'string')
                            .join(' ')
                            .toLowerCase();
                        expect(searchable).toContain(params.q.toLowerCase());
                    }
                    if (params.parent_category_id === data.parentCategoryId) {
                        expect(professional.category).toContain(data.parentCategory);
                    }
                    if (params.minRating !== undefined) {
                        expect(typeof professional.rating).toBe('number');
                        expect(professional.rating).toBeGreaterThanOrEqual(params.minRating);
                    }
                    if (params.radius_km !== undefined) {
                        expect(typeof professional.distance_km).toBe('number');
                        expect(professional.distance_km).toBeGreaterThanOrEqual(0);
                        expect(professional.distance_km).toBeLessThanOrEqual(params.radius_km);
                    }
                    if (params.preferred_currency !== undefined) {
                        expect(professional.preferred_currency).toBe(params.preferred_currency);
                        if (professional.hourly_rate === null) {
                            // Live responses preserve a missing source price as null.
                            expect(professional.hourly_rate_preferred).toBeNull();
                        } else {
                            expect(typeof professional.hourly_rate).toBe('number');
                            expect(typeof professional.hourly_rate_preferred).toBe('number');
                            expect(Number.isFinite(professional.hourly_rate_preferred)).toBe(true);
                        }
                    }
                }
            });
            if (isReset) {
                // Compare IDs rather than volatile profile fields; concurrent edits may require investigation.
                await test.step('Verify reset restores the baseline result IDs', () => {
                    expect(results.map((p: { id: unknown }) => p.id).sort()).toEqual([...defaultIds].sort());
                });
            }
        });
    }
});

test('Filter Panel: Browse Friends keyword, intent and reset API workflow', async ({ publicFilterApi }) => {
    const { keyword, parentCategory, parentId, categoryId } = data.friend;

    const defaultResults = await test.step('Capture the unfiltered baseline', async () => {
        const { body } = await reportFilterSearch(publicFilterApi, 'unfiltered baseline', {}, { auth: false });
        expect(Array.isArray(body)).toBe(true);
        return body;
    });

    // The landing-page link starts with a keyword, and the response does not identify what matched.
    const keywordResults = await test.step('Apply the Browse Friends keyword and verify result IDs', async () => {
        const { body } = await reportFilterSearch(publicFilterApi, 'friend keyword', { q: keyword }, { auth: false });
        expect(Array.isArray(body)).toBe(true);
        for (const professional of body) {
            expect(professional.id).toBeDefined();
        }
        return body;
    });

    // The Study Buddy intent is sent as category filters by the search page.
    await test.step('Apply the Study Buddy intent and verify category and keyword matches', async () => {
        const { body: results } = await reportFilterSearch(publicFilterApi, 'Study Buddy intent', {
            q: keyword,
            category: keyword,
            parent_category_id: parentId,
            category_id: categoryId,
        }, { auth: false });
        expect(Array.isArray(results)).toBe(true);
        expect(results.length).toBeGreaterThan(0);

        const keywordIds = new Set(keywordResults.map((p: { id: unknown }) => p.id));
        for (const professional of results) {
            expect(professional.id).toBeDefined();
            expect(keywordIds.has(professional.id)).toBe(true);
            expect(professional.category).toBe(parentCategory);
            expect(professional.subcategory).toBe(keyword);
        }
    });

    await test.step('Clear the friend filters and verify the baseline result IDs', async () => {
        const { body: resetResults } = await reportFilterSearch(publicFilterApi, 'reset friend filters', {}, { auth: false });
        expect(Array.isArray(resetResults)).toBe(true);
        expect(resetResults.map((p: { id: unknown }) => p.id).sort())
            .toEqual(defaultResults.map((p: { id: unknown }) => p.id).sort());
    });
});
