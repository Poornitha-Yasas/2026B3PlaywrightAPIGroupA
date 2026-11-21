import { ApiClient } from "../client/api-client";


export class ContactRequest {
  constructor(private readonly client: ApiClient) { }


  async sendMessage(requestData: Record<string, unknown>) {
    return this.client.post('contact-requests', requestData, {
      auth: true,
    });
  }
}
