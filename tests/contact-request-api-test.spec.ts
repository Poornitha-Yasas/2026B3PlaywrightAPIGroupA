import { expect, test } from "../src/custom-fixtures.ts/api-fixtures";
import { contactRequest } from "../src/data/contact-request-test-data";
import { recordHttpStatus } from "../src/utils/HttpStatusReporter";


test.describe('Contact Request API Tests', () => {


  test('Send contact request', async ({ contactRequestApi }, testInfo) => {
    const response = await contactRequestApi.sendMessage(contactRequest());
    recordHttpStatus(testInfo, 'POST', response.url(), response.status());
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.status).toBe("pending");
  });


});
