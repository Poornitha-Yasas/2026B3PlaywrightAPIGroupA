import { test, expect } from '../../../src/fixtures/api-fixtures';
import { ChatTestData } from '../../../src/data/chat-test-data';

test.describe('UC-CHAT-03/04: Message validation and content', () => {
  test('TC-CHAT-005: empty message is rejected', async ({ chatApi }) => {
    const response = await chatApi.sendMessage(ChatTestData.chatId, ChatTestData.emptyMessage);
    expect([400, 422], await response.text()).toContain(response.status());
  });

  test('TC-CHAT-006: whitespace-only message is rejected', async ({ chatApi }) => {
    const response = await chatApi.sendMessage(ChatTestData.chatId, ChatTestData.whitespaceMessage);
    expect([400, 422], await response.text()).toContain(response.status());
  });

  test('TC-CHAT-007: special characters are handled', async ({ chatApi }) => {
    const response = await chatApi.sendMessage(ChatTestData.chatId, ChatTestData.specialCharacterMessage);
    expect([200, 201], await response.text()).toContain(response.status());
  });

  test('TC-CHAT-008: long message receives a documented success or validation response', async ({ chatApi }) => {
    const response = await chatApi.sendMessage(ChatTestData.chatId, ChatTestData.longMessage);
    expect([200, 201, 400, 413, 422], await response.text()).toContain(response.status());
  });
});
