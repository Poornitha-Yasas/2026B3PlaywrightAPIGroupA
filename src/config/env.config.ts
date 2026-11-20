
import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    BASE_URL: process.env.BASE_URL || '',
    CHAT_ID: process.env.CHAT_ID || '',
    API_TOKEN: process.env.API_TOKEN || '',
    EMAIL: process.env.EMAIL || '',
    PASSWORD: process.env.PASSWORD || '',
    TOKEN_PATH: process.env.TOKEN_PATH || '',
    DISPLAY_NAME: process.env.DISPLAY_NAME || ''
};

export const envConfig = ENV;

export const MOCK_CHAT_API = !ENV.CHAT_ID || !ENV.API_TOKEN;
export const MOCK_AUTH_API = !ENV.EMAIL || !ENV.PASSWORD || !ENV.TOKEN_PATH;