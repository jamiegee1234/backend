import React from 'react';

interface KpiCardProps {
    title: string;
    value: number;
    prefix?: string;
    suffix?: string;
    description: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, prefix = '', suffix = '', description }) => {
    return (
        <div className="bg-navy-light/50 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-slate/20 hover:border-accent-cyan/50 transition-colors duration-300 animate-slide-in-up">
            <h3 className="text-sm font-medium text-slate uppercase tracking-wider">{title}</h3>
            <p className="mt-1 text-3xl font-semibold text-accent-cyan">
                {prefix}{value.toLocaleString(undefined, { maximumFractionDigits: 2 })}{suffix}
            </p>
            <p className="text-xs text-slate mt-2 h-8">{description}</p>
        </div>
    );
};