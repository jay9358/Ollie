
import React, { useState, useEffect } from 'react';
import type { Product, UserPersona } from '../types';
import { fetchWebsiteHTML } from '../services/websiteService';
import { htmlCache } from '../services/cacheService';

interface MobilePreviewProps {
    products: Product[];
    layout: 'grid' | 'list' | 'carousel';
    activeUser: UserPersona;
    // Optional: when provided, renders a static scrollable image HTML instead of fetching
    personaImage?: string;
}



const MobilePreview = ({ products, layout, activeUser, personaImage }: MobilePreviewProps) => {
    const [clonedHtml, setClonedHtml] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [sourceUrl, setSourceUrl] = useState<string>('');
    const [requestBlocked, setRequestBlocked] = useState<boolean>(false);
    const [isCached, setIsCached] = useState<boolean>(false);
    const [cacheAge, setCacheAge] = useState<number>(0);

    // Function to sanitize HTML and block repeated requests
    const sanitizeHTML = (html: string): string => {
        // Remove or disable scripts that might make repeated requests
        let sanitized = html
            // Remove fetch, XMLHttpRequest, and other request-making scripts
            .replace(/fetch\s*\(/g, '// fetch(')
            .replace(/XMLHttpRequest/g, '// XMLHttpRequest')
            .replace(/axios\./g, '// axios.')
            .replace(/\.ajax\(/g, '// .ajax(')
            .replace(/setInterval\s*\(/g, '// setInterval(')
            .replace(/setTimeout\s*\(/g, '// setTimeout(')
            // Remove meta refresh tags
            .replace(/<meta[^>]*refresh[^>]*>/gi, '')
            // Remove automatic form submissions
            .replace(/onload\s*=\s*["'][^"']*["']/gi, '')
            .replace(/onerror\s*=\s*["'][^"']*["']/gi, '')
            // Add a script to block further requests
            + `
            <script>
                // Block all network requests after page load
                (function() {
                    const originalFetch = window.fetch;
                    const originalXHR = window.XMLHttpRequest;
                    
                    // Override fetch
                    window.fetch = function() {
                        console.log('Blocked fetch request');
                        return Promise.reject(new Error('Requests blocked'));
                    };
                    
                    // Override XMLHttpRequest
                    window.XMLHttpRequest = function() {
                        console.log('Blocked XMLHttpRequest');
                        return {
                            open: function() {},
                            send: function() {},
                            abort: function() {}
                        };
                    };
                    
                    // Block setTimeout and setInterval
                    window.setTimeout = function() { return 0; };
                    window.setInterval = function() { return 0; };
                    
                    console.log('Request blocking activated');
                })();
            </script>`;
        
        return sanitized;
    };

    useEffect(() => {
        // If personaImage is provided, render static HTML with a vertically scrollable image
        if (personaImage) {
            setLoading(false);
            setError(null);
            const staticHtml = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <style>
                        html, body { margin: 0; padding: 0; height: 100%; background: #ffffff; }
                        .container { height: 100vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
                        .hero { width: 100%; display: block; }
                        .spacer { height: 24px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <img class="hero" src="${personaImage}" alt="persona" />
                        <div class="spacer"></div>
                    </div>
                </body>
                </html>
            `;
            setClonedHtml(staticHtml);
            return;
        }

        const loadWebsiteHTML = async () => {
            try {
                setLoading(true);
                setError(null);
                setRequestBlocked(false);
                
                // Set the URL that will be cloned
                const urlToClone = 'https://mokobara.com/products/the-cabin-luggage';
                setSourceUrl(urlToClone);
                
                // Check cache status
                const cacheInfo = htmlCache.getCacheInfo(urlToClone, activeUser.name);
                if (cacheInfo) {
                    setIsCached(true);
                    setCacheAge(cacheInfo.age);
                } else {
                    setIsCached(false);
                    setCacheAge(0);
                }
                
                const html = await fetchWebsiteHTML(activeUser, products);
                
                // Sanitize the HTML to block repeated requests
                const sanitizedHtml = sanitizeHTML(html);
                setClonedHtml(sanitizedHtml);
                
                // Set up a 10-second timeout to block requests
                const timeoutId = setTimeout(() => {
                    setRequestBlocked(true);
                    console.log('Request blocking activated after 10 seconds');
                }, 6000);
                
                // Clean up timeout if component unmounts
                return () => clearTimeout(timeoutId);
                
            } catch (err) {
                setError('Failed to load website content');
                console.error('Error loading website HTML:', err);
            } finally {
                setLoading(false);
            }
        };

        loadWebsiteHTML();
    }, [activeUser, products, layout, personaImage]);

    if (loading) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Cloning website...</p>
                    {sourceUrl && (
                        <p className="text-xs text-gray-500 mt-2">
                            Cloning: {sourceUrl}
                        </p>
                    )}
                    <p className="text-xs text-blue-600 mt-2">
                        🔒 Requests will be blocked after 6 seconds
                    </p>
                    {isCached && (
                        <p className="text-xs text-green-600 mt-1">
                            💾 Using cached content (age: {cacheAge}s)
                        </p>
                    )}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-red-50 rounded-lg">
                <div className="text-center">
                    <p className="text-sm text-red-600 mb-2">{error}</p>
                    {sourceUrl && (
                        <p className="text-xs text-gray-500 mb-2">Failed to clone: {sourceUrl}</p>
                    )}
                    <button 
                        onClick={() => window.location.reload()} 
                        className="text-xs px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full bg-gray-900 rounded-[40px] p-2.5 shadow-2xl">
            <div className="w-full h-full bg-white rounded-[30px] overflow-hidden relative">
                {/* Phone Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-lg z-10"></div>
                





                {/* Iframe Container */}
                <div className="w-full h-full pt-8">
                    <iframe
                        srcDoc={clonedHtml}
                        title="Cloned Website"
                        className="w-full h-full border-0 rounded-[30px]"
                        sandbox={requestBlocked 
                            ? "allow-same-origin" // Very restrictive when requests are blocked
                            : "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals allow-top-navigation-by-user-activation"
                        }
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        style={{ 
                            transform: 'scale(0.8)',
                            transformOrigin: 'top left',
                            width: '125%',
                            height: '125%'
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default MobilePreview;
