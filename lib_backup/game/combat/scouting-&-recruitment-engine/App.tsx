import React from 'react';
import { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ProspectDetailModal } from './components/ProspectDetailModal';
import { simulateScoutingTrip } from './services/geminiService';
import type { Prospect, ScoutingParams, Sport, ScoutingResult, KPIs } from './types';
import { SPORTS } from './constants';
import { Toast } from './components/Toast';

type ProspectFilter = 'all' | 'signed' | 'available';

const App: React.FC = () => {
    const [prospects, setProspects] = useState<Prospect[]>([]);
    const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [activeSport, setActiveSport] = useState<Sport>(SPORTS[0]);
    const [filter, setFilter] = useState<ProspectFilter>('all');
    const [kpis, setKpis] = useState<KPIs>({
        scoutingROI: 0,
        prospectSuccessRate: 0,
        hiddenGemsDiscovered: 0,
        prospectsSigned: 0,
        totalScouted: 0,
    });
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const handleScout = useCallback(async (params: ScoutingParams) => {
        setIsLoading(true);
        setToast(null);
        try {
            const result: ScoutingResult = await simulateScoutingTrip(params);
            
            const newProspects = result.discoveredProspects || [];
            
            setProspects(prev => [...newProspects, ...prev]);
            
            setKpis(prev => {
                const newGems = newProspects.filter(p => p.potentialRating > 85).length;
                const cost = params.budget;
                const value = newProspects.length * 50000; // Arbitrary value per prospect
                const newROI = prev.scoutingROI + (value - cost);
                const newTotalScouted = prev.totalScouted + newProspects.length;

                return {
                    ...prev,
                    scoutingROI: newROI,
                    hiddenGemsDiscovered: prev.hiddenGemsDiscovered + newGems,
                    totalScouted: newTotalScouted,
                };
            });
            setToast({ message: `Scouting trip successful! Discovered ${newProspects.length} new prospect(s).`, type: 'success'});
        } catch (error) {
            console.error("Scouting trip failed:", error);
            setToast({ message: 'Scouting trip failed. Please try again.', type: 'error' });
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSignProspect = useCallback((prospectToSign: Prospect) => {
        setProspects(prev => prev.map(p => 
            p.name === prospectToSign.name && p.country === prospectToSign.country ? { ...p, isSigned: true } : p
        ));
        setKpis(prev => {
            const newProspectsSigned = prev.prospectsSigned + 1;
            const newSuccessRate = prev.totalScouted > 0 ? (newProspectsSigned / prev.totalScouted) * 100 : 0;
            return {
                ...prev,
                prospectsSigned: newProspectsSigned,
                prospectSuccessRate: newSuccessRate,
            };
        });
        setSelectedProspect(prev => prev ? { ...prev, isSigned: true } : null);
        setToast({ message: `${prospectToSign.name} has been signed!`, type: 'success' });
    }, []);

    const handleSelectProspect = (prospect: Prospect) => {
        setSelectedProspect(prospect);
    };

    const handleCloseModal = () => {
        setSelectedProspect(null);
    };
    
    const filteredProspects = useMemo(() => {
        return prospects
            .filter(p => p.sport === activeSport.name)
            .filter(p => {
                if (filter === 'signed') return p.isSigned;
                if (filter === 'available') return !p.isSigned;
                return true;
            });
    }, [prospects, activeSport, filter]);

    return (
        <div className="flex h-screen bg-navy-dark font-sans text-slate-light">
            <Sidebar activeSport={activeSport} setActiveSport={setActiveSport} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-navy-dark p-4 md:p-8">
                    <Dashboard
                        onScout={handleScout}
                        prospects={filteredProspects}
                        onSelectProspect={handleSelectProspect}
                        isLoading={isLoading}
                        kpis={kpis}
                        activeSport={activeSport}
                        filter={filter}
                        setFilter={setFilter}
                    />
                </main>
            </div>
            {selectedProspect && (
                <ProspectDetailModal
                    prospect={selectedProspect}
                    onClose={handleCloseModal}
                    onSignProspect={handleSignProspect}
                />
            )}
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default App;