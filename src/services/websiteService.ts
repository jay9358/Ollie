import type { UserPersona, Product } from '../types';
import { htmlCache } from './cacheService';

// Backend API endpoint for fetching website HTML
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://web-clonerr-56fz.vercel.app/api';

export const fetchWebsiteHTML = async (user: UserPersona, products: Product[]): Promise<string> => {
    try {
        // Use a single, reliable URL like in your working example
        const urlToClone = 'https://mokobara.com/products/the-cabin-luggage';
        
        // Check cache first
        const cachedHtml = htmlCache.get(urlToClone, user.name);
        if (cachedHtml) {
            console.log('Using cached HTML for:', urlToClone);
            return cachedHtml;
        }
        
        console.log('Cache miss, making request to /api/crawl with URL:', urlToClone);
        
        const response = await fetch(`${API_BASE_URL}/crawl`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: urlToClone }),
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);

        // Check if response is HTML (backend not running) - like your working code
        const contentType = response.headers.get('content-type');
        console.log('Content-Type:', contentType);
        
        if (!contentType || !contentType.includes('application/json')) {
            const responseText = await response.text();
            console.log('Non-JSON response:', responseText.substring(0, 200));
            console.warn('Backend not running, using fallback HTML');
            const fallbackHtml = generateMockHTML(user, products);
            // Cache the fallback HTML too
            htmlCache.set(urlToClone, user.name, fallbackHtml);
            return fallbackHtml;
        }

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Response data:', data);

        if (data.success) {
            console.log('Successfully cloned:', urlToClone);
            // Cache the successful response
            htmlCache.set(urlToClone, user.name, data.html);
            return data.html;
        } else {
            throw new Error(data.error || 'Failed to clone website');
        }
    } catch (error) {
        console.error('Error fetching website HTML from backend:', error);
        
        // Fallback to mock HTML if backend is not available
        const fallbackHtml = generateMockHTML(user, products);
        // Cache the fallback HTML
        htmlCache.set('https://mokobara.com/products/the-cabin-luggage', user.name, fallbackHtml);
        return fallbackHtml;
    }
};


// Fallback mock HTML generator
const generateMockHTML = (user: UserPersona, products: Product[]): string => {
    const currentTime = new Date().toLocaleTimeString();
    const currentDate = new Date().toLocaleDateString();
    
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ollie Store - ${user.name}'s Personalized Experience</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #1f2937;
                line-height: 1.5;
                min-height: 100vh;
            }
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
            }
            .header {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                padding: 1rem;
                border-radius: 1rem;
                margin-bottom: 1rem;
                box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .logo { 
                font-weight: 900; 
                font-size: 1.5rem; 
                background: linear-gradient(135deg, #667eea, #764ba2);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            .user-info {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-size: 0.875rem;
                color: #6b7280;
            }
            .user-badge {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 0.75rem 1.5rem;
                margin: 1rem 0;
                border-radius: 2rem;
                font-size: 0.875rem;
                text-align: center;
                box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                animation: pulse 2s infinite;
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            .products {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 1.5rem;
                margin: 2rem 0;
            }
            .product {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-radius: 1rem;
                overflow: hidden;
                box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                transition: all 0.3s ease;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            .product:hover {
                transform: translateY(-8px) scale(1.02);
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            }
            .product-image {
                width: 100%;
                height: 200px;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1rem;
                color: white;
                font-weight: 600;
                text-shadow: 0 2px 4px rgba(0,0,0,0.3);
            }
            .product-info {
                padding: 1.5rem;
            }
            .product-name {
                font-size: 1.1rem;
                font-weight: 600;
                margin-bottom: 0.5rem;
                color: #1f2937;
                line-height: 1.3;
            }
            .product-price {
                font-size: 1.25rem;
                font-weight: 700;
                color: #059669;
            }
            .original-price {
                text-decoration: line-through;
                color: #9ca3af;
                margin-left: 0.5rem;
                font-weight: 400;
            }
            .footer {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                padding: 2rem;
                text-align: center;
                font-size: 0.875rem;
                color: rgba(255, 255, 255, 0.8);
                border-radius: 1rem;
                margin-top: 2rem;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            .status-indicator {
                background: rgba(34, 197, 94, 0.2);
                color: #059669;
                padding: 0.5rem 1rem;
                border-radius: 1rem;
                font-size: 0.75rem;
                margin: 1rem 0;
                display: inline-block;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">🛍️ Ollie Store</div>
                <div class="user-info">
                    <span>👤 ${user.name}</span>
                    <span>•</span>
                    <span>${user.city}</span>
                </div>
            </div>
            
            <div class="user-badge">
                🎯 Personalized for ${user.name} (${user.persona}) • ${user.platform} • ${user.device}
            </div>
            
            <div class="status-indicator">
                ✅ Live Demo • Generated at ${currentTime} on ${currentDate}
            </div>
            
            <div class="products">
                ${products.map(product => `
                    <div class="product">
                        <div class="product-image">${product.name}</div>
                        <div class="product-info">
                            <div class="product-name">${product.name}</div>
                            <div class="product-price">
                                $${product.price}
                                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="footer">
                <p>🚀 Powered by Ollie AI • Personalized for ${user.name}</p>
                <p>Generated on ${currentDate} at ${currentTime}</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

// Health check for backend
export const checkBackendHealth = async (): Promise<boolean> => {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(`${API_BASE_URL}/health`, {
            method: 'GET',
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return response.ok;
    } catch (error) {
        console.warn('Backend health check failed:', error);
        return false;
    }
};

// Test the crawl endpoint with a real URL
export const testCrawlEndpoint = async (): Promise<{ success: boolean; message: string }> => {
    try {
        const response = await fetch(`${API_BASE_URL}/crawl`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                url: 'https://example.com'
            })
        });

        if (!response.ok) {
            return {
                success: false,
                message: `HTTP error! status: ${response.status}`
            };
        }

        const data = await response.json();
        return {
            success: data.success,
            message: data.success ? 'Crawl endpoint is working' : data.error || 'Unknown error'
        };
    } catch (error) {
        return {
            success: false,
            message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
        };
    }
};

// Cache management functions
export const clearCache = (): void => {
    htmlCache.clear();
};

export const getCacheStats = () => {
    return htmlCache.getStats();
};

export const isCached = (url: string, user: string): boolean => {
    return htmlCache.has(url, user);
};
