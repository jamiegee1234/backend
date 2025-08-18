import React from 'react';
import type { Prospect, ScoutingParams, KPIs, Sport } from '../types';
import { ScoutingForm } from './ScoutingForm';
import { ProspectList } from './ProspectList';
import { KpiCard } from './KpiCard';
import { KPI_META } from '../constants';

type ProspectFilter = 'all' | 'signed' | 'available';

interface DashboardProps {
    onScout: (params: ScoutingParams) => void;
    prospects: Prospect[];
    onSelectProspect: (prospect: Prospect) => void;
    isLoading: boolean;
    kpis: KPIs;
    activeSport: Sport;
    filter: ProspectFilter;
    setFilter: (filter: ProspectFilter) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onScout, prospects, onSelectProspect, isLoading, kpis, activeSport, filter, setFilter }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-slate-light mb-4">Dashboard</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                   {Object.entries(KPI_META).map(([key, meta]) => (
                        <KpiCard 
                            key={key}
                            title={meta.title}
                            value={kpis[key]}
                            prefix={meta.prefix}
                            suffix={meta.suffix}
                            description={meta.description}
                        />
                   ))}
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1">
                    <ScoutingForm onScout={onScout} isLoading={isLoading} activeSport={activeSport} />
                </div>
                <div className="lg:col-span-2">
                    <ProspectList 
                        prospects={prospects} 
                        onSelectProspect={onSelectProspect}
                        filter={filter}
                        setFilter={setFilter}
                    />
                </div>
            </div>
        </div>
    );
};