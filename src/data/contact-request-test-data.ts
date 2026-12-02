export const contactRequest = (overrides: Record<string, unknown> = {}) => ({
  pro_user_id: 482,
  purpose: 'friendship',
  message: '[Service: Friend > Study Buddy] sample message',
  ...overrides
});
