import { test as base, expect, request } from '@playwright/test';
import { ApiClient } from '../client/api-client';
import { ChatApi } from '../services/chat-api';
import { ContactRequest } from '../services/contact-request-api';
import { SearchApi } from '../services/search-api';
import { UserApi } from '../services/user-api';
import { ENV, MOCK_AUTH_API } from '../config/env.config';
import { getAuthToken } from '../util/auth-helper';

type MyFixtures = {
    chatApi: ChatApi;
    contactRequestApi: ContactRequest;
    searchApi: SearchApi;
    userApi: UserApi;
};

export const test = base.extend<MyFixtures>({
    chatApi: async ({ request }, use) => {
        const chatApi = new ChatApi(request);
        await use(chatApi);
    },
    contactRequestApi: async ({ }, use) => {
        const context = await request.newContext({
            baseURL: ENV.BASE_URL,
        });

        try {
            const token = await getAuthToken(context);
            await use(new ContactRequest(new ApiClient(context, token, MOCK_AUTH_API)));
        } finally {
            await context.dispose();
        }
    },
    searchApi: async ({ }, use) => {
        const context = await request.newContext({
            baseURL: ENV.BASE_URL,
        });

        try {
            await use(new SearchApi(new ApiClient(context, undefined, MOCK_AUTH_API)));
        } finally {
            await context.dispose();
        }
    },
    userApi: async ({ }, use) => {
        const context = await request.newContext({
            baseURL: ENV.BASE_URL,
        });

        try {
            const token = await getAuthToken(context);
            await use(new UserApi(new ApiClient(context, token, MOCK_AUTH_API)));
        } finally {
            await context.dispose();
        }
    },
});

export { expect };