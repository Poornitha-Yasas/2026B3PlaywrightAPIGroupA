import { ApiClient } from "../client/api-client";


export class SearchApi {
  constructor(private readonly client: ApiClient) { }


  async searchPros(params: Record<string, string | number | boolean> = {}) {
    return this.client.get('pros', {
      auth: false,
      params,
    });
  }
}
