import { expect, test } from '../../../src/fixtures/api-fixtures';
import { searchRequest, searchTestData } from '../../../src/data/search-test-data';

test.describe('Search API Tests', () => {
  test('Search pros by keyword', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest());
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.subcategory.toLowerCase()).toContain('plumb');
    }
  });

  test('Search pros by area', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: 'Kandy' }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.location.toLowerCase()).toContain('kandy');
    }
  });

  test('Search pros by service and area', async ({ searchApi }) => {
    // The home page sends location and category for this search.
    const response = await searchApi.searchPros({ location: 'Colombo', category: 'Plumbing' });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.subcategory.toLowerCase()).toContain('plumb');
      expect(pro.location.toLowerCase()).toContain('colombo');
    }
  });

  test('Search by area is not case sensitive', async ({ searchApi }) => {
    const upperResponse = await searchApi.searchPros(searchRequest({ q: 'KANDY' }));
    const lowerResponse = await searchApi.searchPros(searchRequest({ q: 'kandy' }));
    const upperBody = await upperResponse.json();
    const lowerBody = await lowerResponse.json();
    expect(lowerBody.length).toBe(upperBody.length);
  });

  test('Search is not case sensitive', async ({ searchApi }) => {
    const upperResponse = await searchApi.searchPros(searchRequest({ q: 'PLUMBER' }));
    const lowerResponse = await searchApi.searchPros(searchRequest({ q: 'plumber' }));
    const upperBody = await upperResponse.json();
    const lowerBody = await lowerResponse.json();
    expect(lowerBody.length).toBe(upperBody.length);
  });

  test('Search with empty keyword returns all pros', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: '' }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
  });

  test('Search with no matching keyword returns empty list', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: 'zzzNoSuchPro123' }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual([]);
  });

  test('Search with special characters returns empty list', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: "' OR 1=1--" }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual([]);
  });

  test('Verify search API when search field is left empty', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchTestData.emptySearch);
    expect(response.status()).toBe(200);

    const body = await response.json();
    const prosList = Array.isArray(body) ? body : (body.pros || body.data);

    expect(prosList).toBeDefined();
    expect(Array.isArray(prosList)).toBeTruthy();
    expect(prosList.length).toBeGreaterThan(0);
  });

  test('Verify search API with completely empty parameters', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchTestData.noParams);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toBeDefined();
  });
});
