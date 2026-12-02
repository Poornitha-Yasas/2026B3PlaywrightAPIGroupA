import {ApiClient} from '../client/api-client';

export class ConsoleRequestsApi {
    constructor(private readonly client: ApiClient) {
        
    }

    async getRequests() {
        return this.client.get('console/requests',{auth: true,});
    }

    async getSentRequests() {
        return this.client.get('console/requests/sent', {auth: true});
    }
}