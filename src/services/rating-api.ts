import { ApiClient } from '../client/api-client';

export type RatingPayload = {
  category_id: number;
  rating: number;
  comment: string;
};

export class RatingApi {
  constructor(private readonly client: ApiClient) {}

  create(proId: number, rating: RatingPayload) {
    return this.client.post(`pros/${proId}/reviews`, rating, { auth: true });
  }
}
