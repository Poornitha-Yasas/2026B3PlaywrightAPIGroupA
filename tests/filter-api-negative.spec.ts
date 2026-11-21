import { expect, test } from '../src/custom-fixtures.ts/api-fixtures';
import { filterNegativeTestData, filterNoMatchKeyword } from '../src/data/filter-api-test-data';

test.describe('Filter Panel negative API tests', () => {
    for (const data of filterNegativeTestData) {
        test(`${data.id}: ${data.name}`, async ({ filterApi }, testInfo) => {
            const response = await filterApi.searchPros(data.params, { allowHttpErrors: true });
            const body = await response.json();
            if ('expected' in data) {
                expect(response.status()).toBe(200);
                expect(Array.isArray(body)).toBe(true);
                if (data.expected === 'empty') {
                    expect(body).toEqual([]);
                } else {
                    const baseline = await filterApi.searchPros({});
                    expect(baseline.status()).toBe(200);
                    const defaults = await baseline.json();
                    expect(Array.isArray(defaults)).toBe(true);
                    expect(defaults.length).toBeGreaterThan(0);
                    expect(body.map((p: { id: unknown }) => p.id).sort())
                        .toEqual(defaults.map((p: { id: unknown }) => p.id).sort());
                    expect(body.every((p: { distance_km?: number }) => p.distance_km === undefined)).toBe(true);
                }
                return;
            }

            // Pending cases still surface server errors and malformed JSON.
            expect(response.status()).toBeGreaterThanOrEqual(200);
            expect(response.status()).toBeLessThan(500);
            expect(body).not.toBeNull();
            expect(typeof body).toBe('object');
            if (response.status() === 200) expect(Array.isArray(body)).toBe(true);
            const summary = {
                status: response.status(),
                shape: Array.isArray(body) ? 'array' : 'object',
                resultCount: Array.isArray(body) ? body.length : undefined,
            };
            await testInfo.attach('validation-diagnostic', {
                body: JSON.stringify(summary), contentType: 'application/json',
            });
            test.skip(true, data.pending);
        });
    }

    test('FP-N08: nonexistent keyword returns no matches', async ({ filterApi }) => {
        const response = await filterApi.searchPros({ q: filterNoMatchKeyword });
        expect(response.status()).toBe(200);
        expect(await response.json()).toEqual([]);
    });

    test('FP-N14: public search without a Bearer token', async ({ publicFilterApi }) => {
        const response = await publicFilterApi.searchPros({}, { auth: false, allowHttpErrors: true });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBe(true);
        for (const professional of body) expect(professional.id).toBeDefined();
    });
});
