import { expect, test } from "../../../src/custom-fixtures.ts/api-fixtures";
import { userInfo } from "../../../src/data/user-api-test-data";
import { recordHttpStatus } from "../../../src/utils/HttpStatusReporter";


test.describe('User API Tests', () => {


  test('Get logged-in user info', async ({ userApi }, testInfo) => {
    const response = await userApi.getProfile();
    recordHttpStatus(testInfo, 'GET', response.url(), response.status());
    console.log(response.json())
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.display_name).toBe(userInfo.loggedInUser.displayName);
    expect(body.email).toEqual(userInfo.loggedInUser.email);
  });


});
