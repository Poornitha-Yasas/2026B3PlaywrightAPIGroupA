import { test as base, expect, request } from '@playwright/test';
import { ApiClient } from '../client/api-client';
import { UserApi } from '../services/user-api';
import { ContactRequest } from '../services/contact-request-api';
import { FilterApi } from '../services/filter-api';
import { envConfig } from '../config/env.config';
import { getAuthToken } from '../util/auth-helper';



type MyFixtures = {
  apiClient: ApiClient;
  userApi: UserApi;
  contactRequestApi: ContactRequest;
  filterApi: FilterApi;
  publicFilterApi: FilterApi;
};

export const test = base.extend<MyFixtures>({
  apiClient: async ({ }, use) => {
    const context = await request.newContext({
      baseURL: envConfig.BASE_URL,
    });

    try {
      const token = await getAuthToken(context);
      const client = new ApiClient(context, token);

      await use(client);
    } finally {
      await context.dispose();
    }
  },

  userApi: async ({ apiClient }, use) => {
    await use(new UserApi(apiClient));
  },
  contactRequestApi: async ({ apiClient }, use) => {
    await use(new ContactRequest(apiClient));
  },

  publicFilterApi: async ({ }, use) => {
    const context = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      await use(new FilterApi(new ApiClient(context, '')));
    } finally {
      await context.dispose();
    }
  },

  filterApi: async ({ apiClient }, use) => {
    await use(new FilterApi(apiClient));
  }
});

export { expect };
