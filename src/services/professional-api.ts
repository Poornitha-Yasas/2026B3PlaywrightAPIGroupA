import type { APIRequestContext } from '@playwright/test';

export class ProfessionalApi {
  constructor(private readonly context: APIRequestContext) {}

  getById(id: number) {
    return this.context.get(`pros/${id}`);
  }
}
