/**
 * Simple LocalStorage service for article persistence
 * Single Responsibility: Handle localStorage operations safely
 */
export class LocalStorageService {
    /**
     * Save data to localStorage with error handling
     */
    static save<T>(key: string, data: T): boolean {
        try {
            const serializedData = JSON.stringify(data);
            localStorage.setItem(key, serializedData);
            return true;
        } catch (error) {
            console.error(`Failed to save data to localStorage (key: ${key}):`, error);
            return false;
        }
    }

    /**
     * Load data from localStorage with error handling
     */
    static load<T>(key: string, defaultValue?: T): T | null {
        try {
            const item = localStorage.getItem(key);
            if (item === null) {
                return defaultValue || null;
            }
            return JSON.parse(item) as T;
        } catch (error) {
            console.error(`Failed to load data from localStorage (key: ${key}):`, error);
            return defaultValue || null;
        }
    }

    /**
     * Remove item from localStorage
     */
    static remove(key: string): boolean {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Failed to remove item from localStorage (key: ${key}):`, error);
            return false;
        }
    }

    /**
     * Check if localStorage is available
     */
    static isAvailable(): boolean {
        try {
            const testKey = '__storage_test__';
            localStorage.setItem(testKey, 'test');
            localStorage.removeItem(testKey);
            return true;
        } catch {
            return false;
        }
    }
}