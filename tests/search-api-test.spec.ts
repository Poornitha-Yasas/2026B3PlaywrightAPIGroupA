import { expect } from '@playwright/test';
import { test } from '../src/custom-fixtures.ts/api-fixtures';
import { searchTestData } from '../src/data/search-test-data';

test.describe('Search API Tests', () => {

  test('Verify search API when search field is left empty', async ({ searchApi }) => {
    // 1. Call API with empty search data (or searchApi.searchPros())
    const response = await searchApi.searchPros(searchTestData.emptySearch);

    // 2. Assert HTTP Status is 200 OK
    expect(response.status()).toBe(200);

    const body = await response.json();

    // 3. Assert default list of pros is returned
    // (Depending on API structure, it's either an array directly or body.data / body.pros)
    const prosList = Array.isArray(body) ? body : (body.pros || body.data);

    expect(prosList).toBeDefined();
    expect(Array.isArray(prosList)).toBeTruthy();
    expect(prosList.length).toBeGreaterThan(0); // Should return default available professionals
  });

  test('Verify search API with completely empty parameters', async ({ searchApi }) => {
    // Calling without any parameters at all: GET /api/pros
    const response = await searchApi.searchPros();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toBeDefined();
  });

  

});
