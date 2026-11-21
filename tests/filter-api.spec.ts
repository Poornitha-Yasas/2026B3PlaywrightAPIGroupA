import { expect, test } from '../src/custom-fixtures.ts/api-fixtures';
import { filterApiTestData} from '../src/data/filter-api-test-data';

test.describe('Filter Panel API Tests', () => {
  
//FP-001 - Search by keyword
    test('FP-001: search by keyword', async ({ filterApi }) => {

  const response = await filterApi.searchPros({
    q: filterApiTestData.keywords,
    preferred_currency: filterApiTestData.preferredCurrency
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body)).toBeTruthy();

  expect(body.length).toBeGreaterThan(0);

  for (const professional of body) {

    const keyword = filterApiTestData.keywords.toLowerCase();

    const searchableText = [
      professional.name,
      professional.category,
      professional.subcategory,
      professional.service_pairs,
      ...(Array.isArray(professional.service_options)
        ? professional.service_options
        : [])
    ]
      .filter((value): value is string => typeof value === 'string')
      .join(' ')
      .toLowerCase();

    expect(searchableText).toContain(keyword);
  }
});

  //FP-002 – Filter by parent category
  test('FP-002: filter by parent category', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({
      parent_category_id: filterApiTestData.parentCategoryId,
    });
    expect(resp.status()).toBe(200);
    const body = await resp.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    for (const professional of body) {
      expect(professional.category).toContain(filterApiTestData.parentCategory);
    }
  });

  // FP-003 – filter by minimum rating
  test('FP-003: filter by minimum rating', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({ minRating: filterApiTestData.minRating });
    expect(resp.status()).toBe(200);
    const results = await resp.json();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
    for (const professional of results) {
      expect(typeof professional.rating).toBe('number');
      expect(professional.rating).toBeGreaterThanOrEqual(filterApiTestData.minRating);
    }
  });

  // FP-004 – filter by radius
  test('FP-004: filter by search radius', async ({ filterApi }) => {
    const { lat, lng, radiusKm } = filterApiTestData;
    const resp = await filterApi.searchPros({ lat, lng, radius_km: radiusKm });
    expect(resp.status()).toBe(200);
    const results = await resp.json();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
    for (const professional of results) {
      expect(typeof professional.distance_km).toBe('number');
      expect(professional.distance_km).toBeGreaterThanOrEqual(0);
      expect(professional.distance_km).toBeLessThanOrEqual(radiusKm);
    }
  });

  // FP-005 – filter by lat/lng
  test('FP-005: filter by lat/lng', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({
      lat: filterApiTestData.lat,
      lng: filterApiTestData.lng,
    });
    expect(resp.status()).toBe(200);
    const body = await resp.json();
    expect(Array.isArray(body)).toBeTruthy();
  });

  // FP-006 – filter by preferred currency
  test('FP-006: filter by currency', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({
      preferred_currency: filterApiTestData.preferredCurrency,
    });

    expect(resp.status()).toBe(200);
    const body = await resp.json();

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

  // FP-007 – combined filters
  test('FP-007: combined filters', async ({ filterApi }) => {
    const resp = await filterApi.searchPros(filterApiTestData.combined);
    expect(resp.status()).toBe(200);
    const body = await resp.json();
    expect(Array.isArray(body)).toBeTruthy();
  });

  // FP-013 – response JSON structure sanity
  test('FP-013: response structure sanity check', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({});
    expect(resp.status()).toBe(200);
    const body = await resp.json();
    expect(Array.isArray(body)).toBeTruthy();
    body.forEach((p: any) => expect(p.id).toBeDefined());
  });

  // FP-014 – boundary values (rating=0, radius=0)
  test('FP-014: boundary filter values', async ({ filterApi }) => {
    const resp = await filterApi.searchPros({ minRating: 0, radius_km: 0 });
    expect(resp.status()).toBe(200);
    const body = await resp.json();
    expect(Array.isArray(body)).toBeTruthy();
  });
});
