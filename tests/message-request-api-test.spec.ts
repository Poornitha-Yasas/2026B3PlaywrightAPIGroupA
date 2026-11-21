import { expect } from "@playwright/test";
import { test } from "../src/custom-fixtures.ts/api-fixtures";
import { contactRequest } from "../src/data/message-request-test-data";

test.describe('Contact Request API Tests', () => {
  test('Send contact request', async ({ contactRequestApi }) => {
    const response = await contactRequestApi.sendMessage(contactRequest());
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject({ status: 'pending' });
    expect(typeof body.id).toBe('number');
  });
});
