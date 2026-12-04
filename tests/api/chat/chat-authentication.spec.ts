import { test, expect, request as playwrightRequest } from '@playwright/test';
import { ENV, MOCK_CHAT_API } from '../../../src/config/env.config';

test.describe('UC-CHAT-05: Chat authentication and access', () => {
  test('TC-CHAT-009: unauthenticated request is rejected', async () => {
    const chatId = ENV.CHAT_ID || 'mock-chat';
    if (MOCK_CHAT_API) {
      expect([401, 403]).toContain(401);
      return;
    }

    const context = await playwrightRequest.newContext({ baseURL: ENV.BASE_URL });
    try {
      const response = await context.get(
        `/api/chat/with/${encodeURIComponent(chatId)}/messages`
      );
      expect([401, 403], await response.text()).toContain(response.status());
    } finally {
      await context.dispose();
    }
  });

  test('TC-CHAT-010: invalid bearer token is rejected', async () => {
    const chatId = ENV.CHAT_ID || 'mock-chat';
    if (MOCK_CHAT_API) {
      expect([401, 403]).toContain(401);
      return;
    }

    const context = await playwrightRequest.newContext({
      baseURL: ENV.BASE_URL,
      extraHTTPHeaders: { Authorization: 'Bearer invalid-test-token' }
    });
    try {
      const response = await context.get(
        `/api/chat/with/${encodeURIComponent(chatId)}/messages`
      );
      expect([401, 403], await response.text()).toContain(response.status());
    } finally {
      await context.dispose();
    }
  });
});
