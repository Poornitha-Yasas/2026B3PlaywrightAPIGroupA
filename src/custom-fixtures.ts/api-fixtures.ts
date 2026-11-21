import { test as base, expect, request } from '@playwright/test';
import { ApiClient } from '../client/api-client';
import { UserApi } from '../services/user-api';
import { envConfig } from '../config/env.config';
import { getAuthToken } from '../util/auth-helper';
import { ContactRequest } from '../services/contact-request-api';
import { SearchApi } from '../services/search-api';
import { ConsoleRequestsApi } from '../services/console-requests-api';
import { ConsoleChatApi } from '../services/console-chat-api';
import { ConsoleApproveRequestApi } from '../services/console-request-approve-api';
import { ConsoleRejectRequestApi } from '../services/console-request-reject-spi';


type MyFixtures = {
  apiClient: ApiClient;
  userApi: UserApi;
  contactRequestApi: ContactRequest;
  searchApi: SearchApi;
  consoleRequestsApi: ConsoleRequestsApi;
  consoleChatApi: ConsoleChatApi;
  consoleApproveRequestApi: ConsoleApproveRequestApi;
  consoleRejectRequestApi: ConsoleRejectRequestApi;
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
  searchApi: async ({ apiClient }, use) => {
    await use(new SearchApi(apiClient));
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
});

export { expect };
