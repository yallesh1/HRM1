
import dotenv from 'dotenv';

dotenv.config();

export const config = {
    baseURL: process.env.BASE_URL || 
        'https://opensource-demo.orangehrmlive.com/',

    username: process.env.ORANGEHRM_USERNAME || 'Admin',

    password: process.env.ORANGEHRM_PASSWORD || 'admin123',

    timeout: parseInt(process.env.TIMEOUT) || 60000,

    headless: process.env.HEADLESS === 'true',

    browser: process.env.BROWSER || 'chromium',
};

export default config;

