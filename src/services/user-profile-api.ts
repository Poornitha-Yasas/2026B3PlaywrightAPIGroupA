import { ApiClient } from '../client/api-client';

export class UserProfileApi {
  constructor(private readonly client: ApiClient) {}

  getCurrentUser() {
    return this.client.get('me', { auth: true });
  }

  getProfessional(proId: number) {
    return this.client.get(`pros/${proId}`, { auth: true });
  }

  getReviews(proId: number) {
    return this.client.get(`pros/${proId}/my-reviews`, { auth: true });
  }
}
