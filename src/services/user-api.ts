import { ApiClient } from "../client/api-client";


export class UserApi {
  constructor(private readonly client: ApiClient) { }

  async getProfile() {
    return this.client.get('me', { auth: true });
  }

}