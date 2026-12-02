import { expect, test } from '../../../src/custom-fixtures.ts/api-fixtures';

test.describe('Console Request Approval API Tests', () => {
  test('Approve contact request 450', async ({ consoleApproveRequestApi }) => {
    const response = await consoleApproveRequestApi.approveRequest(450);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual({ ok: true });
  });
});
