import { ApiClient } from '../client/api-client';

export class ConsoleApproveRequestApi {
  constructor(private readonly client: ApiClient) {}

  async approveRequest(requestId: number) {
    return this.client.patch(
      `contact-requests/${requestId}`,
      { status: 'approved' },
      { auth: true }
    );
  }
}
