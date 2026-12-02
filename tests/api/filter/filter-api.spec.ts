import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';
import { filterApiTestData } from '../../../src/data/filter-api-test-data';
import { reportFilterSearch } from './filter-api-reporting';

test.describe('Filter Panel API Tests', () => {
  test('FP-001: search by keyword', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'keyword search', {
      q: filterApiTestData.keywords,
      preferred_currency: filterApiTestData.preferredCurrency,
    });
    await test.step('Check keyword matches in each professional', () => {
      expect(Array.isArray(body)).toBeTruthy();
      expect(body.length).toBeGreaterThan(0);

      const keyword = filterApiTestData.keywords.toLowerCase();
      for (const professional of body) {
        const searchableText = [
          professional.name,
          professional.category,
          professional.subcategory,
          professional.service_pairs,
          ...(Array.isArray(professional.service_options)
            ? professional.service_options
            : []),
        ]
          .filter((value): value is string => typeof value === 'string')
          .join(' ')
          .toLowerCase();

        expect(searchableText).toContain(keyword);
      }
    });
  });

  test('FP-002: filter by parent category', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'parent category search', {
      parent_category_id: filterApiTestData.parentCategoryId,
    });
    await test.step('Check each professional belongs to the requested category', () => {
      expect(Array.isArray(body)).toBeTruthy();
      expect(body.length).toBeGreaterThan(0);
      for (const professional of body) {
        expect(professional.category).toContain(filterApiTestData.parentCategory);
      }
    });
  });

  test('FP-003: filter by minimum rating', async ({ filterApi }) => {
    const { body: results } = await reportFilterSearch(filterApi, 'minimum rating search', {
      minRating: filterApiTestData.minRating,
    });
    await test.step('Check each rating meets the minimum', () => {
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      for (const professional of results) {
        expect(typeof professional.rating).toBe('number');
        expect(professional.rating).toBeGreaterThanOrEqual(filterApiTestData.minRating);
      }
    });
  });

  test('FP-004: filter by search radius', async ({ filterApi }) => {
    const { lat, lng, radiusKm } = filterApiTestData;
    const { body: results } = await reportFilterSearch(filterApi, 'radius search', {
      lat,
      lng,
      radius_km: radiusKm,
    });
    await test.step('Check each distance is within the search radius', () => {
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      for (const professional of results) {
        expect(typeof professional.distance_km).toBe('number');
        expect(professional.distance_km).toBeGreaterThanOrEqual(0);
        expect(professional.distance_km).toBeLessThanOrEqual(radiusKm);
      }
    });
  });

  test('FP-005: filter by lat/lng', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'coordinate search', {
      lat: filterApiTestData.lat,
      lng: filterApiTestData.lng,
    });
    await test.step('Check the coordinate search returns an array', () => {
      expect(Array.isArray(body)).toBeTruthy();
    });
  });

  test('FP-006: filter by currency', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'currency search', {
      preferred_currency: filterApiTestData.preferredCurrency,
    });
    await test.step('Check display currency and converted hourly rates', () => {
      expect(Array.isArray(body)).toBe(true);
      expect(body.length).toBeGreaterThan(0);

      for (const professional of body) {
        // Original currency can differ from the requested display currency.
        expect(professional.preferred_currency).toBe(filterApiTestData.preferredCurrency);

        if (professional.hourly_rate === null) {
          expect(professional.hourly_rate_preferred).toBeNull();
        } else {
          expect(Number.isFinite(professional.hourly_rate)).toBe(true);
          expect(Number.isFinite(professional.hourly_rate_preferred)).toBe(true);
        }
      }
    });
  });

  test('FP-007: combined filters', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'combined filters', filterApiTestData.combined);
    await test.step('Check combined filters return an array', () => {
      expect(Array.isArray(body)).toBeTruthy();
    });
  });

  test('FP-013: response structure sanity check', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'unfiltered search', {});
    await test.step('Check each result has an ID', () => {
      expect(Array.isArray(body)).toBeTruthy();
      for (const professional of body) {
        expect(professional.id).toBeDefined();
      }
    });
  });

  // FP-014 – boundary values (rating=0, radius=0)
  test('FP-014: boundary filter values', async ({ filterApi }) => {
    const { body } = await reportFilterSearch(filterApi, 'zero rating and radius', {
      minRating: 0,
      radius_km: 0,
    });
    await test.step('Check zero rating and radius return an array', () => {
      expect(Array.isArray(body)).toBeTruthy();
    });
  });
});
