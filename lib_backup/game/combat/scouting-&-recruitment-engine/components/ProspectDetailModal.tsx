import React from 'react';
import type { Prospect } from '../types';
import { RadarChart } from './RadarChart';

interface ProspectDetailModalProps {
    prospect: Prospect;
    onClose: () => void;
    onSignProspect: (prospect: Prospect) => void;
}

export const ProspectDetailModal: React.FC<ProspectDetailModalProps> = ({ prospect, onClose, onSignProspect }) => {
    
    const handleSign = () => {
        if (!prospect.isSigned) {
            onSignProspect(prospect);
        }
    }

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-navy-light/70 backdrop-blur-xl border border-slate/20 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-slide-in-up text-slate-light"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 sm:p-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-3xl font-extrabold text-slate-light">{prospect.name}</h2>
                            <p className="text-md text-slate">{prospect.age} years old | {prospect.country} | {prospect.sport}</p>
                        </div>
                        <button onClick={onClose} className="text-slate hover:text-accent-cyan transition-colors">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <div className="border-t border-slate/20 pt-6">
                                <h3 className="text-lg font-semibold text-accent-cyan mb-3">Prospect Backstory</h3>
                                <p className="text-slate-light leading-relaxed">{prospect.backstory}</p>
                            </div>

                             <div className="mt-6">
                                <h3 className="text-lg font-semibold text-accent-cyan mb-3">Potential Analysis</h3>
                                <div className="flex items-center space-x-4 p-4 bg-navy-dark/50 rounded-lg">
                                   <div className="text-center">
                                        <p className="text-sm text-slate">Potential</p>
                                        <p className="text-4xl font-bold text-accent-gold">{prospect.potentialRating}</p>
                                   </div>
                                   <div className="flex-1">
                                        <div className="w-full bg-slate/30 rounded-full h-4">
                                            <div className="bg-gradient-to-r from-yellow-400 to-accent-gold h-4 rounded-full" style={{ width: `${prospect.potentialRating}%` }}></div>
                                        </div>
                                        <p className="text-xs text-slate mt-2">AI analysis projects a high ceiling for this prospect, indicating significant room for growth.</p>
                                   </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 md:mt-0 md:border-t border-slate/20 md:pt-6">
                            <h3 className="text-lg font-semibold text-accent-cyan mb-3 text-center">Key Stats</h3>
                            <div className="w-full h-80 flex items-center justify-center">
                                <RadarChart stats={prospect.stats} />
                            </div>
                        </div>
                    </div>
                     <div className="mt-8 pt-6 border-t border-slate/20 flex justify-end space-x-3">
                        <button 
                            onClick={onClose}
                            className="px-6 py-2 rounded-md text-sm font-medium text-slate-light bg-slate/20 hover:bg-slate/30 transition-colors"
                        >
                            Close
                        </button>
                        <button 
                            onClick={handleSign}
                            disabled={prospect.isSigned}
                            className="px-6 py-2 rounded-md text-sm font-medium text-navy-dark bg-accent-cyan hover:bg-opacity-80 shadow-md transition-colors disabled:bg-slate/50 disabled:cursor-not-allowed disabled:text-slate"
                        >
                            {prospect.isSigned ? 'Signed' : 'Sign Prospect'}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};