import { test, expect } from '../../../src/fixtures/api-fixtures';
import { ChatTestData } from '../../../src/data/chat-test-data';

test.describe('UC-CHAT-01: Retrieve chat messages', () => {

    test('TC-CHAT-001: retrieve messages successfully', async ({ chatApi }) => {

        const response = await chatApi.getMessages(ChatTestData.chatId);

        expect(response.status(), await response.text()).toBe(200);

        expect(response.headers()['content-type']).toContain('application/json');

        const body: unknown = await response.json();

        expect(body).toBeDefined();
    });

    test('TC-CHAT-002: retrieve messages with a smaller limit', async ({ chatApi }) => {

        const response = await chatApi.getMessages(
            ChatTestData.chatId,
            ChatTestData.smallLimit
        );

        expect(response.status(), await response.text()).toBe(200);

        expect(await response.json()).toBeDefined();
    });

});