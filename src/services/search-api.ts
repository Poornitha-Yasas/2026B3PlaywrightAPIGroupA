import { ApiClient } from '../client/api-client';
import type { SearchFilterParams } from '../data/search-test-data';

export class SearchApi {
  constructor(private readonly client: ApiClient) {}

  /**
   * Calls GET /api/pros
   * If params are omitted or empty, it performs the default "all pros" search.
   */
  async searchPros(params?: SearchFilterParams) {
    return this.client.get('pros', {
      auth: false,
      params: { ...params } as Record<string, string | number | boolean>,
    });
  }
}

