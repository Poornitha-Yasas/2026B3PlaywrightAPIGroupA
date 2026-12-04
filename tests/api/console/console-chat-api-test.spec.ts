import{expect, test,} from "../../../src/custom-fixtures.ts/api-fixtures";
test.describe('Console Chat API Tests', () => {
    test('Get console chat messages', async ({ consoleChatApi }) => {
        const response = await consoleChatApi.getChatMessages();
        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');
        const body: unknown = await response.json();
        expect(body).not.toBeNull();
    });
});