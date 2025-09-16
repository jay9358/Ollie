
import React from 'react';
import type { UserPersona } from '../types';

interface UserPersonaCardProps {
    user: UserPersona;
    isActive: boolean;
    onClick: () => void;
}

const DetailItem = ({ label, value }: { label: string; value: string }) => (
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-bold text-lg leading-tight">{value}</p>
    </div>
);

const UserPersonaCard = ({ user, isActive, onClick }: UserPersonaCardProps) => {
    const Avatar = user.avatar;

    return (
        <div 
            onClick={onClick}
            className={`cursor-pointer bg-white p-5 rounded-2xl border-2 transition-all shadow-sm hover:shadow-md hover:border-blue-500 ${isActive ? 'border-blue-500' : 'border-gray-200'}`}
        >
            <div className="flex justify-between items-start mb-4">
                <span className="bg-gray-100 px-4 py-1.5 rounded-full text-sm font-medium">{user.name}</span>
                {isActive && (
                    <span className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Active
                    </span>
                )}
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 relative">
                <DetailItem label="City" value={user.city} />
                <DetailItem label="Platform" value={user.platform} />
                <DetailItem label="Device" value={user.device} />
                <DetailItem label="Type of Ad" value={user.adType} />
                <DetailItem label="Persona" value={user.persona} />
                <DetailItem label="Lands On" value={user.landsOn} />
                <div className="absolute -right-5 -bottom-5 w-28 h-28">
                    <Avatar className="w-full h-full object-contain"/>
                </div>
            </div>
        </div>
    );
};

export default UserPersonaCard;
