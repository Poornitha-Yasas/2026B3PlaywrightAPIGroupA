import { test as base, expect, request } from '@playwright/test';
import { ApiClient } from '../client/api-client';
import { envConfig } from '../config/env.config';
import { ConsoleChatApi } from '../services/console-chat-api';
import { ConsoleApproveRequestApi } from '../services/console-request-approve-api';
import { ConsoleRejectRequestApi } from '../services/console-request-reject-api';
import { ConsoleRequestsApi } from '../services/console-requests-api';
import { ContactRequest } from '../services/contact-request-api';
import { FilterApi } from '../services/filter-api';
import { ChatApi } from '../services/chat-api';
import { SearchApi } from '../services/search-api';
import { RatingApi } from '../services/rating-api';
import { UserApi } from '../services/user-api';
import { UserProfileApi } from '../services/user-profile-api';
import { getAuthToken } from '../util/auth-helper';
import { RegisterApi } from '../services/register-api';

type MyFixtures = {
  apiClient: ApiClient;
  chatApi: ChatApi;
  userApi: UserApi;
  userProfileApi: UserProfileApi;
  contactRequestApi: ContactRequest;
  searchApi: SearchApi;
  ratingApi: RatingApi;
  filterApi: FilterApi;
  publicFilterApi: FilterApi;
  consoleRequestsApi: ConsoleRequestsApi;
  consoleChatApi: ConsoleChatApi;
  consoleApproveRequestApi: ConsoleApproveRequestApi;
  consoleRejectRequestApi: ConsoleRejectRequestApi;
  registerApi: RegisterApi;
};

export const test = base.extend<MyFixtures>({
  apiClient: async ({}, use) => {
    const context = await request.newContext({ baseURL: envConfig.BASE_URL });

    try {
      const token = await getAuthToken(context);
      await use(new ApiClient(context, token));
    } finally {
      await context.dispose();
    }
  },
  chatApi: async ({ request: apiRequest }, use) => {
    await use(new ChatApi(apiRequest));
  },
  userApi: async ({ apiClient }, use) => {
    await use(new UserApi(apiClient));
  },
  userProfileApi: async ({ apiClient }, use) => {
    await use(new UserProfileApi(apiClient));
  },
  contactRequestApi: async ({ apiClient }, use) => {
    await use(new ContactRequest(apiClient));
  },
  searchApi: async ({ apiClient }, use) => {
    await use(new SearchApi(apiClient));
  },
  ratingApi: async ({ apiClient }, use) => {
    await use(new RatingApi(apiClient));
  },
  filterApi: async ({ apiClient }, use) => {
    await use(new FilterApi(apiClient));
  },
  publicFilterApi: async ({}, use) => {
    const context = await request.newContext({ baseURL: envConfig.BASE_URL });
    try {
      await use(new FilterApi(new ApiClient(context, '')));
    } finally {
      await context.dispose();
    }
  },
  consoleRequestsApi: async ({ apiClient }, use) => {
    await use(new ConsoleRequestsApi(apiClient));
  },
  consoleChatApi: async ({ apiClient }, use) => {
    await use(new ConsoleChatApi(apiClient));
  },
  consoleApproveRequestApi: async ({ apiClient }, use) => {
    await use(new ConsoleApproveRequestApi(apiClient));
  },
  consoleRejectRequestApi: async ({ apiClient }, use) => {
    await use(new ConsoleRejectRequestApi(apiClient));
  },
 registerApi: async ({ }, use) => {
    const context = await request.newContext({
      baseURL: envConfig.BASE_URL,
    });

    try {
      // Give the test a registration service backed by this request context.
      await use(new RegisterApi(new ApiClient(context)));
    } finally {
      // Release the context after the test to avoid leaking network resources.
      await context.dispose();
    }
  },

});

export { expect };
