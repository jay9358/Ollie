
import React from 'react';
import AttributeTag from './AttributeTag';
import type { Attribute } from '../types';

interface AttributeSectionProps {
    title: string;
    subtitle: string;
    attributes: Attribute[];
}

const AttributeSection = ({ title, subtitle, attributes }: AttributeSectionProps) => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
            <div className="flex flex-wrap gap-2.5">
                {attributes.map((attr, index) => (
                    // @ts-ignore - React automatically filters out key prop
                    <AttributeTag key={index} label={attr.label} value={attr.value} />
                ))}
            </div>
        </div>
    );
};

export default AttributeSection;
