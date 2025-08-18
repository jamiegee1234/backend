import React, { useState } from 'react';
import type { ScoutingParams, Sport } from '../types';
import { LOCATIONS, EVENT_TYPES } from '../constants';

interface ScoutingFormProps {
    onScout: (params: ScoutingParams) => void;
    isLoading: boolean;
    activeSport: Sport;
}

export const ScoutingForm: React.FC<ScoutingFormProps> = ({ onScout, isLoading, activeSport }) => {
    const [budget, setBudget] = useState<number>(50000);
    const [location, setLocation] = useState<string>(LOCATIONS[0]);
    const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onScout({ budget, location, eventType, sport: activeSport });
    };

    return (
        <div className="bg-navy-light/50 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-slate/20 animate-slide-in-up sticky top-24">
            <h3 className="text-xl font-bold text-slate-light mb-4 flex items-center">
                <span className="mr-2 text-accent-cyan">{activeSport.icon}</span>
                New Scouting Trip
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-slate">Budget</label>
                    <input
                        type="range"
                        id="budget"
                        min="10000"
                        max="250000"
                        step="10000"
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full h-2 bg-slate/30 rounded-lg appearance-none cursor-pointer accent-accent-cyan"
                    />
                    <div className="text-center font-semibold text-accent-cyan mt-1">${budget.toLocaleString()}</div>
                </div>
                <div>
                    <label htmlFor="location" className="block text-sm font-medium text-slate">Location</label>
                    <select
                        id="location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-navy-light border-slate/30 focus:outline-none focus:ring-accent-cyan focus:border-accent-cyan sm:text-sm rounded-md text-slate-light"
                    >
                        {LOCATIONS.map(loc => <option key={loc}>{loc}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="eventType" className="block text-sm font-medium text-slate">Event Type</label>
                    <select
                        id="eventType"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-navy-light border-slate/30 focus:outline-none focus:ring-accent-cyan focus:border-accent-cyan sm:text-sm rounded-md text-slate-light"
                    >
                        {EVENT_TYPES.map(evt => <option key={evt}>{evt}</option>)}
                    </select>
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-navy-dark bg-accent-cyan hover:bg-opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-navy-dark focus:ring-accent-cyan disabled:bg-slate/50 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-navy-dark"></div>
                    ) : (
                        'Initiate Scouting'
                    )}
                </button>
            </form>
        </div>
    );
};