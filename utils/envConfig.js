/**
 * Environment Configuration Helper
 * Loads and exports environment variables
 */
import dotenv from 'dotenv';

// Load .env file
dotenv.config();

export const config = {
    baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/',
    username: process.env.USERNAME || 'Admin',
    password: process.env.PASSWORD || 'admin123',
    timeout: parseInt(process.env.TIMEOUT) || 60000,
    headless: process.env.HEADLESS === 'true',
    browser: process.env.BROWSER || 'chromium',
};

export default config;
