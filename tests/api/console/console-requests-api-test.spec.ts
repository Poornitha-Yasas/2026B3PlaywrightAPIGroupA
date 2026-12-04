import {expect, test,} from "../../../src/custom-fixtures.ts/api-fixtures";

test.describe('Console Requests API Tests', () => {
    test('Get console requests', async ({ consoleRequestsApi }) => {
        const response = await consoleRequestsApi.getRequests();
        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');
        const body: unknown = await response.json();
        expect(body).not.toBeNull();
    });
});