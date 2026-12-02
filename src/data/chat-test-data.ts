import { ENV } from '../config/env.config';

export const ChatTestData = {
  chatId: ENV.CHAT_ID,
  validMessage: `Playwright API test ${Date.now()}`,
  secondMessage: `Second Playwright API test ${Date.now()}`,
  emptyMessage: '',
  whitespaceMessage: '   ',
  specialCharacterMessage: 'Hello! @#$% 123',
  longMessage: 'A'.repeat(5000),
  defaultLimit: 200,
  smallLimit: 10,
  invalidChatId: 'invalid-chat-id'
} as const;
