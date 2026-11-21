import type { APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(
    private readonly context: APIRequestContext,
    private readonly token: string
  ) { }

  async get(
    url: string,
    options?: { auth?: boolean; allowHttpErrors?: boolean }
  ) {
    const headers: Record<string, string> = {};

    if (options?.auth) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await this.context.get(url, { headers });

    if (!response.ok() && !options?.allowHttpErrors) {
      throw new Error(
        `GET ${url} failed: ${response.status()} ${await response.text()}`
      );
    }

    return response;
  }

  async post(
    url: string,
    data: Record<string, unknown>,
    options?: { auth?: boolean }
  ) {
    const headers: Record<string, string> = {};

    if (options?.auth) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await this.context.post(url, {
      data,
      headers,
    });

    if (!response.ok()) {
      throw new Error(
        `POST ${url} failed: ${response.status()} ${await response.text()}`
      );
    }

    return response;
  }
}