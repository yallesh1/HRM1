/**
 * Utility Helper Functions for OrangeHRM Automation Framework
 */

/**
 * Generate a random email address
 * @returns {string} Random email (e.g., test_abc123_1234567890@test.com)
 */
export function generateRandomEmail() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    return `test_${random}_${timestamp}@test.com`;
}

/**
 * Generate random alphanumeric string
 * @param {number} length - Length of string (default: 10)
 * @returns {string} Random string
 */
export function generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Generate random number within range
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number
 */
export function generateRandomNumber(min = 1, max = 1000) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Get current date in specified format
 * @param {string} format - 'YYYY-MM-DD', 'DD-MM-YYYY', or 'MM-DD-YYYY'
 * @returns {string} Formatted date
 */
export function getCurrentDate(format = 'YYYY-MM-DD') {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    switch (format) {
        case 'DD-MM-YYYY':
            return `${day}-${month}-${year}`;
        case 'MM-DD-YYYY':
            return `${month}-${day}-${year}`;
        case 'YYYY-MM-DD':
        default:
            return `${year}-${month}-${day}`;
    }
}

/**
 * Get future date by adding days
 * @param {number} daysToAdd - Number of days to add
 * @param {string} format - Date format
 * @returns {string} Future date
 */
export function getFutureDate(daysToAdd, format = 'YYYY-MM-DD') {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    switch (format) {
        case 'DD-MM-YYYY':
            return `${day}-${month}-${year}`;
        case 'MM-DD-YYYY':
            return `${month}-${day}-${year}`;
        case 'YYYY-MM-DD':
        default:
            return `${year}-${month}-${day}`;
    }
}

/**
 * Get past date by subtracting days
 * @param {number} daysToSubtract - Number of days to subtract
 * @param {string} format - Date format
 * @returns {string} Past date
 */
export function getPastDate(daysToSubtract, format = 'YYYY-MM-DD') {
    const date = new Date();
    date.setDate(date.getDate() - daysToSubtract);
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    switch (format) {
        case 'DD-MM-YYYY':
            return `${day}-${month}-${year}`;
        case 'MM-DD-YYYY':
            return `${month}-${day}-${year}`;
        case 'YYYY-MM-DD':
        default:
            return `${year}-${month}-${day}`;
    }
}

/**
 * Wait for specified time in milliseconds
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after delay
 */
export function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Capture screenshot with custom name
 * @param {Page} page - Playwright page object
 * @param {string} name - Screenshot name (without extension)
 * @returns {Promise} Screenshot buffer
 */
export async function captureScreenshot(page, name) {
    const timestamp = Date.now();
    const path = `test-results/screenshots/${name}_${timestamp}.png`;
    await page.screenshot({ path, fullPage: true });
    console.log(`Screenshot saved: ${path}`);
    return path;
}

/**
 * Generate random phone number
 * @param {string} format - 'US' or 'GENERIC' (default: 'GENERIC')
 * @returns {string} Random phone number
 */
export function generateRandomPhoneNumber(format = 'GENERIC') {
    if (format === 'US') {
        const areaCode = generateRandomNumber(200, 999);
        const prefix = generateRandomNumber(200, 999);
        const lineNumber = generateRandomNumber(1000, 9999);
        return `(${areaCode}) ${prefix}-${lineNumber}`;
    }
    // Generic format
    return generateRandomNumber(1000000000, 9999999999).toString();
}

/**
 * Convert string to title case
 * @param {string} str - Input string
 * @returns {string} Title cased string
 */
export function toTitleCase(str) {
    return str
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Wait for file download to complete
 * @param {Download} download - Playwright download object
 * @param {string} savePath - Path to save the file
 * @returns {Promise<string>} Path where file was saved
 */
export async function waitForDownload(download, savePath) {
    await download.saveAs(savePath);
    console.log(`File downloaded: ${savePath}`);
    return savePath;
}

/**
 * Generate random username
 * @param {number} length - Length of username (default: 8)
 * @returns {string} Random username
 */
export function generateRandomUsername(length = 8) {
    const prefix = 'user_';
    const random = generateRandomString(length);
    return prefix + random;
}

/**
 * Format timestamp to readable string
 * @returns {string} Formatted timestamp (e.g., "2025-01-28_14-30-45")
 */
export function getTimestamp() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
}
