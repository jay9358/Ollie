interface CacheEntry {
    html: string;
    timestamp: number;
    url: string;
    user: string;
}

interface CacheService {
    get: (url: string, user: string) => string | null;
    set: (url: string, user: string, html: string) => void;
    clear: () => void;
    has: (url: string, user: string) => boolean;
    getCacheInfo: (url: string, user: string) => { isCached: boolean; age: number } | null;
}

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const MAX_CACHE_SIZE = 10; // Maximum number of cached entries

class HTMLCacheService implements CacheService {
    private cache: Map<string, CacheEntry> = new Map();

    private generateKey(url: string, user: string): string {
        return `${url}:${user}`;
    }

    private isExpired(entry: CacheEntry): boolean {
        return Date.now() - entry.timestamp > CACHE_DURATION;
    }

    private cleanupExpired(): void {
        const now = Date.now();
        const entries = Array.from(this.cache.entries());
        for (const [key, entry] of entries) {
            if (now - entry.timestamp > CACHE_DURATION) {
                this.cache.delete(key);
            }
        }
    }

    private enforceMaxSize(): void {
        if (this.cache.size > MAX_CACHE_SIZE) {
            // Remove oldest entries
            const entries = Array.from(this.cache.entries());
            entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
            
            const toRemove = entries.slice(0, this.cache.size - MAX_CACHE_SIZE);
            toRemove.forEach(([key]) => this.cache.delete(key));
        }
    }

    get(url: string, user: string): string | null {
        const key = this.generateKey(url, user);
        const entry = this.cache.get(key);
        
        if (!entry) {
            return null;
        }

        if (this.isExpired(entry)) {
            this.cache.delete(key);
            return null;
        }

        console.log(`Cache hit for ${url} (age: ${Math.round((Date.now() - entry.timestamp) / 1000)}s)`);
        return entry.html;
    }

    set(url: string, user: string, html: string): void {
        const key = this.generateKey(url, user);
        
        this.cache.set(key, {
            html,
            timestamp: Date.now(),
            url,
            user
        });

        this.cleanupExpired();
        this.enforceMaxSize();
        
        console.log(`Cached HTML for ${url} (cache size: ${this.cache.size})`);
    }

    has(url: string, user: string): boolean {
        const key = this.generateKey(url, user);
        const entry = this.cache.get(key);
        
        if (!entry) {
            return false;
        }

        if (this.isExpired(entry)) {
            this.cache.delete(key);
            return false;
        }

        return true;
    }

    getCacheInfo(url: string, user: string): { isCached: boolean; age: number } | null {
        const key = this.generateKey(url, user);
        const entry = this.cache.get(key);
        
        if (!entry) {
            return null;
        }

        if (this.isExpired(entry)) {
            this.cache.delete(key);
            return null;
        }

        return {
            isCached: true,
            age: Math.round((Date.now() - entry.timestamp) / 1000)
        };
    }

    clear(): void {
        this.cache.clear();
        console.log('Cache cleared');
    }

    // Get cache statistics
    getStats(): { size: number; entries: Array<{ url: string; user: string; age: number }> } {
        const entries = Array.from(this.cache.entries()).map(([key, entry]) => ({
            url: entry.url,
            user: entry.user,
            age: Math.round((Date.now() - entry.timestamp) / 1000)
        }));

        return {
            size: this.cache.size,
            entries
        };
    }
}

// Export singleton instance
export const htmlCache = new HTMLCacheService();
export type { CacheService, CacheEntry };
