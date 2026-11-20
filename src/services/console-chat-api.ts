import { ApiClient } from '../client/api-client';

export class ConsoleChatApi{
    constructor(private readonly client: ApiClient){} 

    async getChatMessages()
    {
        return this.client.get('chat/threads',{auth: true,});
    }
}