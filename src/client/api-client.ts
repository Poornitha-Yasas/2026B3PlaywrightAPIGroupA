import type { APIRequestContext, APIResponse } from '@playwright/test';
import { ENV } from '../config/env.config';

type GetOptions = {
  auth?: boolean;
  allowHttpErrors?: boolean;
  params?: Record<string, string | number | boolean>;
};

type RequestOptions = {
  auth?: boolean;
};

function mockResponse(
  status: number,
  body: unknown,
  contentType = 'application/json',
): APIResponse {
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
    headerValue: async (name: string) =>
      name.toLowerCase() === 'content-type' ? contentType : null,
    headerValues: async (name: string) =>
      name.toLowerCase() === 'content-type' ? [contentType] : [],
  } as unknown as APIResponse;
}

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly token?: string,
    private readonly mock = false,
  ) {}

  private authHeaders(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  private mockForGet(path: string): APIResponse | null {
    if (!this.mock) return null;
    if (path === 'me') {
      return mockResponse(200, {
        display_name: ENV.DISPLAY_NAME,
        email: ENV.EMAIL,
      });
    }
    if (path === 'pros') {
      return mockResponse(200, { pros: [{ id: 1, name: 'Mock Pro' }] });
    }
    return null;
  }

  private mockForPost(path: string, data?: Record<string, unknown>): APIResponse | null {
    if (!this.mock) return null;
    if (path === 'contact-requests') {
      return mockResponse(201, { status: 'pending', ...(data || {}) });
    }
    return null;
  }

  async get(path: string, options?: GetOptions): Promise<APIResponse> {
    const mocked = this.mockForGet(path);
    if (mocked) return mocked;

    const headers = options?.auth === false ? {} : this.authHeaders();
    return this.request.get(path, {
      headers,
      ...(options?.params ? { params: options.params } : {}),
    });
  }

  async post(
    path: string,
    data?: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<APIResponse> {
    const mocked = this.mockForPost(path, data);
    if (mocked) return mocked;

    const headers = options?.auth === false ? {} : this.authHeaders();
    return this.request.post(path, {
      ...(data !== undefined ? { data } : {}),
      headers,
    });
  }

  async patch(
    path: string,
    data?: object,
    options?: RequestOptions,
  ): Promise<APIResponse> {
    const headers = options?.auth === false ? {} : this.authHeaders();
    return this.request.patch(path, {
      ...(data !== undefined ? { data } : {}),
      headers,
    });
  }

  async put(path: string, data?: object): Promise<APIResponse> {
    return this.request.put(path, {
      headers: this.authHeaders(),
      ...(data ? { data } : {}),
    });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(path, { headers: this.authHeaders() });
  }
}
