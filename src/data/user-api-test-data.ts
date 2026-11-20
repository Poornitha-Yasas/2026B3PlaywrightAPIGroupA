import { ENV, MOCK_AUTH_API } from '../config/env.config';

export const userInfo = {
  loggedInUser: {
    displayName: ENV.DISPLAY_NAME || '',
    email: MOCK_AUTH_API ? (ENV.EMAIL || 'mock@example.com') : ENV.EMAIL
  }
};
