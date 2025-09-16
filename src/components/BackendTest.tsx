import React, { useState } from 'react';
import { checkBackendHealth, testCrawlEndpoint } from '../services/websiteService';

const BackendTest = () => {
    const [healthStatus, setHealthStatus] = useState<string>('');
    const [crawlStatus, setCrawlStatus] = useState<string>('');
    const [testing, setTesting] = useState<boolean>(false);

    const testHealth = async () => {
        setTesting(true);
        setHealthStatus('Testing...');
        
        const isHealthy = await checkBackendHealth();
        setHealthStatus(isHealthy ? '✅ Backend is healthy' : '❌ Backend is not responding');
        setTesting(false);
    };

    const testCrawl = async () => {
        setTesting(true);
        setCrawlStatus('Testing crawl...');
        
        const result = await testCrawlEndpoint();
        setCrawlStatus(result.success ? `✅ ${result.message}` : `❌ ${result.message}`);
        setTesting(false);
    };

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-4">
            <h3 className="font-semibold text-gray-800 mb-3">Backend Connection Test</h3>
            
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <button
                        onClick={testHealth}
                        disabled={testing}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 disabled:opacity-50"
                    >
                        Test Health
                    </button>
                    <span className="text-sm text-gray-600">{healthStatus}</span>
                </div>
                
                <div className="flex items-center gap-3">
                    <button
                        onClick={testCrawl}
                        disabled={testing}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 disabled:opacity-50"
                    >
                        Test Crawl
                    </button>
                    <span className="text-sm text-gray-600">{crawlStatus}</span>
                </div>
            </div>
        </div>
    );
};

export default BackendTest;
