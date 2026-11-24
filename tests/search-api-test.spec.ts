import { expect, test } from "../src/custom-fixtures.ts/api-fixtures";
import { searchRequest } from "../src/data/search-test-data";


test.describe('Search API Tests', () => {


  test('Search pros by keyword', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest());
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.subcategory.toLowerCase()).toContain("plumb");
    }
  });


  test('Search pros by area', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: "Kandy" }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.location.toLowerCase()).toContain("kandy");
    }
  });


  test('Search pros by service and area', async ({ searchApi }) => {
    // Typing "Plumber in Colombo" makes the website send: location=Colombo&category=Plumbing
    const response = await searchApi.searchPros({ location: "Colombo", category: "Plumbing" });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    for (const pro of body) {
      expect(pro.subcategory.toLowerCase()).toContain("plumb");
      expect(pro.location.toLowerCase()).toContain("colombo");
    }
  });


  test('Search by area is not case sensitive', async ({ searchApi }) => {
    const upperResponse = await searchApi.searchPros(searchRequest({ q: "KANDY" }));
    const lowerResponse = await searchApi.searchPros(searchRequest({ q: "kandy" }));
    const upperBody = await upperResponse.json();
    const lowerBody = await lowerResponse.json();
    expect(lowerBody.length).toBe(upperBody.length);
  });


  test('Search is not case sensitive', async ({ searchApi }) => {
    const upperResponse = await searchApi.searchPros(searchRequest({ q: "PLUMBER" }));
    const lowerResponse = await searchApi.searchPros(searchRequest({ q: "plumber" }));
    const upperBody = await upperResponse.json();
    const lowerBody = await lowerResponse.json();
    expect(lowerBody.length).toBe(upperBody.length);
  });


  test('Search with empty keyword returns all pros', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: "" }));
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
  });


  test('Search with no matching keyword returns empty list', async ({ searchApi }) => {
    const response = await searchApi.searchPros(searchRequest({ q: "zzzNoSuchPro123" }));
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


});
