import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';

test.describe('Console Request Rejection API Tests', () => {
  test('Reject contact request 416', async ({ consoleRejectRequestApi }) => {
    const response = await consoleRejectRequestApi.rejectRequest(416);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual({ ok: true });
  });
});