import { ApiClient } from '../client/api-client';

export class ConsoleRejectRequestApi {
  constructor(private readonly client: ApiClient) {}

  async rejectRequest(requestId: number) {
    return this.client.patch(
      `contact-requests/${requestId}`,
      { status: 'rejected' },
      { auth: true }
    );
  }
}
