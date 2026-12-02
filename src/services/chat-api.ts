
import type { APIRequestContext, APIResponse } from '@playwright/test';
import { MOCK_CHAT_API, envConfig } from '../config/env.config';

function mockResponse(status: number, body: unknown, contentType = 'application/json'): APIResponse {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  return {
    status: () => status,
    ok: () => status >= 200 && status < 300,
    json: async () => body,
    text: async () => text,
    body: async () => Buffer.from(text),
    headers: () => ({ 'content-type': contentType }),
    headersArray: async () => [{ name: 'content-type', value: contentType }],
    statusText: () => String(status),
    url: () => '',
    dispose: async () => {},
    securityDetails: async () => null,
    serverAddr: async () => null,
    allHeaders: async () => ({ 'content-type': contentType }),
    headerValue: async (name: string) => (name.toLowerCase() === 'content-type' ? contentType : null),
    headerValues: async (name: string) => (name.toLowerCase() === 'content-type' ? [contentType] : [])
  } as unknown as APIResponse;
}

export class ChatApi {
  constructor(private request: APIRequestContext) {}

  private getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${envConfig.API_TOKEN}`,
      'Content-Type': 'application/json'
    };
  }

  async getMessages(
    chatId: string,
    limit: number = 200
  ): Promise<APIResponse> {
    if (MOCK_CHAT_API) {
      return mockResponse(200, { chatId, limit, messages: [] });
    }

    return this.request.get(
      `/api/chat/with/${encodeURIComponent(chatId)}/messages`,
      {
        headers: this.getHeaders(),
        params: { limit }
      }
    );
  }

  async sendMessage(
    chatId: string,
    message: string
  ): Promise<APIResponse> {
    if (MOCK_CHAT_API) {
      if (message.trim().length === 0) {
        return mockResponse(422, { error: 'Message is required' });
      }
      return mockResponse(201, { chatId, message, status: 'sent' });
    }

    return this.request.post(
      `/api/chat/with/${encodeURIComponent(chatId)}/messages`,
      {
        headers: this.getHeaders(),
        data: { message }
      }
    );
  }
}
