import React from 'react';
import type { SessionData } from '../constant';

interface SessionInfoProps {
    session: SessionData;
    activeUserCount: number;
}

const SessionInfo = ({ session, activeUserCount }: SessionInfoProps) => {
    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{session.name}</h3>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {session.layout} layout
                </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                    <span className="font-medium">Users:</span> {activeUserCount}
                </div>
                <div>
                    <span className="font-medium">Products:</span> {session.products.length}
                </div>
                <div>
                    <span className="font-medium">Product Attributes:</span> {session.productAttributes.length}
                </div>
                <div>
                    <span className="font-medium">User Attributes:</span> {session.userAttributes.length}
                </div>
            </div>
        </div>
    );
};

export default SessionInfo;
