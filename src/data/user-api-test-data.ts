import { ENV } from '../config/env.config';

export const userInfo = {
  loggedInUser: {
    displayName: ENV.DISPLAY_NAME || '',
    email: ENV.EMAIL || ''
  }
};
