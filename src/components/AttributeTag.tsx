
import React from 'react';

interface AttributeTagProps {
    label: string;
    value: string;
}

const AttributeTag = ({ label, value }: AttributeTagProps) => {
    return (
        <div className="bg-gray-100 p-3 rounded-lg flex-grow text-center">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="font-medium text-sm text-gray-900">{value}</p>
        </div>
    );
};

export default AttributeTag;
