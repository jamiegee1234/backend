import React from 'react';
import type { Prospect } from '../types';
import { ProspectCard } from './ProspectCard';

type ProspectFilter = 'all' | 'signed' | 'available';

interface ProspectListProps {
    prospects: Prospect[];
    onSelectProspect: (prospect: Prospect) => void;
    filter: ProspectFilter;
    setFilter: (filter: ProspectFilter) => void;
}

export const ProspectList: React.FC<ProspectListProps> = ({ prospects, onSelectProspect, filter, setFilter }) => {
    const filters: { label: string, value: ProspectFilter }[] = [
        { label: 'All', value: 'all' },
        { label: 'Available', value: 'available' },
        { label: 'Signed', value: 'signed' },
    ];
    
    return (
        <div className="bg-navy-light/50 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-slate/20 animate-slide-in-up">
            <div className="flex justify-between items-center mb-4">
                 <h3 className="text-xl font-bold text-slate-light">Scouted Prospects</h3>
                 <div className="flex space-x-1 bg-navy-light p-1 rounded-md">
                     {filters.map(f => (
                         <button 
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                                filter === f.value ? 'bg-slate/30 text-accent-cyan' : 'text-slate hover:bg-slate/10'
                            }`}
                         >
                            {f.label}
                         </button>
                     ))}
                 </div>
            </div>
           
            {prospects.length === 0 ? (
                <div className="text-center py-10 text-slate">
                    <p>No prospects found matching your criteria.</p>
                    <p className="text-sm">Initiate a new scouting trip to discover talent.</p>
                </div>
            ) : (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {prospects.map((prospect, index) => (
                        <ProspectCard 
                            key={`${prospect.name}-${index}`} 
                            prospect={prospect} 
                            onSelectProspect={onSelectProspect} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};