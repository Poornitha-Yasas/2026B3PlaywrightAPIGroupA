import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';

test.describe('Console Request Rejection API Tests', () => {
  test('Reject contact request', async ({ consoleRequestsApi, consoleRejectRequestApi }) => {
    const requestsResponse = await consoleRequestsApi.getRequests();
    const requests = await requestsResponse.json();
    expect(Array.isArray(requests)).toBe(true);
    expect(requests.length).toBeGreaterThan(0);

    const requestId = requests[0].id;
    expect(typeof requestId).toBe('number');

    const response = await consoleRejectRequestApi.rejectRequest(requestId);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual({ ok: true });
  });
});