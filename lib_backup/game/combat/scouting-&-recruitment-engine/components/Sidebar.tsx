import React from 'react';
import type { Sport } from '../types';
import { SPORTS } from '../constants';

interface SidebarProps {
    activeSport: Sport;
    setActiveSport: (sport: Sport) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSport, setActiveSport }) => {
    return (
        <nav className="w-20 md:w-64 bg-navy-light text-slate-light flex flex-col shadow-lg">
            <div className="p-4 border-b border-slate/20 flex items-center justify-center md:justify-start">
                <div className="w-10 h-10 bg-accent-cyan rounded-md flex items-center justify-center text-navy-dark font-bold text-xl md:mr-3">
                    JGP
                </div>
                <span className="hidden md:block text-lg font-semibold text-slate-light">Sports</span>
            </div>
            <ul className="flex-1 mt-4">
                {SPORTS.map(sport => (
                    <li key={sport.name} className="px-2">
                        <button
                            onClick={() => setActiveSport(sport)}
                            className={`flex items-center w-full p-3 my-1 rounded-lg transition-colors duration-200 group ${
                                activeSport.name === sport.name
                                    ? 'bg-accent-cyan/10 text-accent-cyan'
                                    : 'text-slate hover:bg-slate/10 hover:text-slate-light'
                            }`}
                        >
                            <span className={`flex-shrink-0 transition-colors duration-200 ${
                                activeSport.name === sport.name ? 'text-accent-cyan' : 'text-slate group-hover:text-slate-light'
                            }`}>{sport.icon}</span>
                            <span className="ml-4 hidden md:block">{sport.name}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};