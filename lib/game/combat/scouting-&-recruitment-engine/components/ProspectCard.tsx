import React from 'react';
import type { Prospect } from '../types';

interface ProspectCardProps {
    prospect: Prospect;
    onSelectProspect: (prospect: Prospect) => void;
}

export const ProspectCard: React.FC<ProspectCardProps> = ({ prospect, onSelectProspect }) => {
    const mainStat = Object.entries(prospect.stats)[0];

    const signedClasses = prospect.isSigned ? 'border-accent-cyan/50' : 'border-slate/20';

    return (
        <div className={`bg-navy-dark/50 p-4 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 border ${signedClasses} hover:border-accent-cyan animate-fade-in`}>
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-lg text-slate-light">{prospect.name}</h4>
                    <p className="text-sm text-slate">{prospect.age} years old | {prospect.country}</p>
                </div>
                <div className="text-right">
                    <div className="font-bold text-lg text-slate-light">{mainStat[1]}</div>
                    <div className="text-xs text-slate uppercase">{mainStat[0]}</div>
                </div>
            </div>
            <div className="flex justify-between items-center mt-3">
                 <div className="flex items-center">
                    <span className="text-sm font-semibold mr-2 text-slate">Potential:</span>
                    <div className="w-24 bg-slate/30 rounded-full h-2.5">
                        <div className="bg-accent-gold h-2.5 rounded-full" style={{ width: `${prospect.potentialRating}%` }}></div>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    {prospect.isSigned && (
                         <span className="text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded-full">Signed</span>
                    )}
                    <button 
                        onClick={() => onSelectProspect(prospect)}
                        className="text-sm font-medium text-navy-dark bg-accent-cyan hover:bg-opacity-80 px-3 py-1 rounded-md transition-colors"
                    >
                        View Report
                    </button>
                </div>
            </div>
        </div>
    );
};