import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';
import { filterNegativeTestData, filterNoMatchKeyword } from '../../../src/data/filter-api-test-data';
import { reportFilterSearch } from './filter-api-reporting';

test.describe('Filter Panel negative API tests', () => {
    for (const data of filterNegativeTestData) {
        test(`${data.id}: ${data.name}`, async ({ filterApi }, testInfo) => {
            const { body, status } = await reportFilterSearch(filterApi, data.name, data.params, {
                pendingValidation: 'pending' in data,
            });
            if ('expected' in data) {
                await test.step('Verify the filtered response is an array', () => {
                    expect(Array.isArray(body)).toBe(true);
                });
                if (data.expected === 'empty') {
                    await test.step('Verify the filter returns no matches', () => {
                        expect(body).toEqual([]);
                    });
                } else {
                    const { body: defaults } = await reportFilterSearch(filterApi, 'unfiltered baseline', {});
                    await test.step('Verify baseline results match and distance is omitted', () => {
                        expect(Array.isArray(defaults)).toBe(true);
                        expect(defaults.length).toBeGreaterThan(0);
                        expect(body.map((p: { id: unknown }) => p.id).sort())
                            .toEqual(defaults.map((p: { id: unknown }) => p.id).sort());
                        expect(body.every((p: { distance_km?: number }) => p.distance_km === undefined)).toBe(true);
                    });
                }
                return;
            }

            await test.step('Check JSON while filter validation requirements are pending', async () => {
                expect(body).not.toBeNull();
                expect(typeof body).toBe('object');
                if (status === 200) {
                    expect(Array.isArray(body)).toBe(true);
                }
                const summary = {
                    status,
                    shape: Array.isArray(body) ? 'array' : 'object',
                    resultCount: Array.isArray(body) ? body.length : undefined,
                };
                await testInfo.attach('validation-diagnostic', {
                    body: JSON.stringify(summary),
                    contentType: 'application/json',
                });
            });
            test.skip(true, data.pending);
        });
    }

    test('FP-N08: nonexistent keyword returns no matches', async ({ filterApi }) => {
        const { body } = await reportFilterSearch(filterApi, 'nonexistent keyword', { q: filterNoMatchKeyword });
        await test.step('Verify the keyword returns an empty array', () => {
            expect(body).toEqual([]);
        });
    });

    test('FP-N14: public search without a Bearer token', async ({ publicFilterApi }) => {
        const { body } = await reportFilterSearch(publicFilterApi, 'public search', {}, { auth: false });
        await test.step('Verify public search returns an array with result IDs', () => {
            expect(Array.isArray(body)).toBe(true);
            for (const professional of body) {
                expect(professional.id).toBeDefined();
            }
        });
    });
});
