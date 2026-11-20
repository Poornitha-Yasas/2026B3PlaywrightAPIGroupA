import type { APIRequestContext } from '@playwright/test';
import { MOCK_AUTH_API, envConfig } from '../config/env.config';

export async function getAuthToken(
  context: APIRequestContext
): Promise<string> {
  if (MOCK_AUTH_API) {
    return 'mock-token';
  }

  const requestBody = {
    email: envConfig.EMAIL,
    password: envConfig.PASSWORD
  };

  const response = await context.post(envConfig.TOKEN_PATH, {
    data: requestBody
  });

  if (!response.ok()) {
    throw new Error(
      `Authentication failed: ${response.status()} ${await response.text()}`
    );
  }

  const body = await response.json();

  if (!body.token || typeof body.token !== 'string') {
    throw new Error('Authentication response did not contain a valid token');
  }

  return body.token;
}