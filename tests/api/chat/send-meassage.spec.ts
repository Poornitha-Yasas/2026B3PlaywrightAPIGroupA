import { test, expect } from '../../../src/fixtures/api-fixtures';
import { ChatTestData } from '../../../src/data/chat-test-data';

test.describe('UC-CHAT-02: Send chat messages', () => {

    test('TC-CHAT-003: send a valid message', async ({ chatApi }) => {

        const response = await chatApi.sendMessage(
            ChatTestData.chatId,
            ChatTestData.validMessage
        );

        expect([200, 201]).toContain(response.status());
    });

    test('TC-CHAT-004: send a second valid message', async ({ chatApi }) => {

        const response = await chatApi.sendMessage(
            ChatTestData.chatId,
            ChatTestData.secondMessage
        );

        expect([200, 201]).toContain(response.status());
    });

});