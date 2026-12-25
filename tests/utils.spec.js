import { test, expect } from '@playwright/test';
import { 
    generateRandomEmail, 
    generateRandomString, 
    generateRandomNumber,
    getCurrentDate,
    getFutureDate,
    getPastDate,
    generateRandomUsername,
    toTitleCase
} from '../utils/helpers.js';

test.describe('Utility Functions Tests', () => {
    
    test('should generate random email', () => {
        const email1 = generateRandomEmail();
        const email2 = generateRandomEmail();
        
        expect(email1).toContain('@test.com');
        expect(email1).toContain('test_');
        expect(email1).not.toBe(email2); // Should be unique
        console.log('Generated emails:', email1, email2);
    });

    test('should generate random string of specific length', () => {
        const str5 = generateRandomString(5);
        const str15 = generateRandomString(15);
        
        expect(str5.length).toBe(5);
        expect(str15.length).toBe(15);
        console.log('Generated strings:', str5, str15);
    });

    test('should generate random number in range', () => {
        const num = generateRandomNumber(10, 20);
        
        expect(num).toBeGreaterThanOrEqual(10);
        expect(num).toBeLessThanOrEqual(20);
        console.log('Generated number:', num);
    });

    test('should get current date in different formats', () => {
        const dateYMD = getCurrentDate('YYYY-MM-DD');
        const dateDMY = getCurrentDate('DD-MM-YYYY');
        const dateMDY = getCurrentDate('MM-DD-YYYY');
        
        expect(dateYMD).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(dateDMY).toMatch(/^\d{2}-\d{2}-\d{4}$/);
        expect(dateMDY).toMatch(/^\d{2}-\d{2}-\d{4}$/);
        
        console.log('Current dates:', { dateYMD, dateDMY, dateMDY });
    });

    test('should get future date', () => {
        const futureDate = getFutureDate(10);
        const currentDate = getCurrentDate();
        
        expect(futureDate).not.toBe(currentDate);
        console.log('Future date (10 days):', futureDate);
    });

    test('should get past date', () => {
        const pastDate = getPastDate(5);
        const currentDate = getCurrentDate();
        
        expect(pastDate).not.toBe(currentDate);
        console.log('Past date (5 days ago):', pastDate);
    });

    test('should generate random username', () => {
        const username = generateRandomUsername(10);
        
        expect(username).toContain('user_');
        expect(username.length).toBe(15); // 'user_' (5) + 10 characters
        console.log('Generated username:', username);
    });

    test('should convert to title case', () => {
        const result = toTitleCase('hello world from playwright');
        
        expect(result).toBe('Hello World From Playwright');
        console.log('Title case:', result);
    });
});
