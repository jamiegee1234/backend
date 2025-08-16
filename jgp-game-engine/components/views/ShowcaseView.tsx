import React, { useState } from 'react';
import Header from '../showcase/Header';
import HeroSection from '../showcase/HeroSection';
import PillarsSection from '../showcase/PillarsSection';
import FighterForge from '../showcase/FighterForge';
import SimulationDashboard from '../showcase/SimulationDashboard';
import FutureTechSection from '../showcase/FutureTechSection';
import DatabaseSchemaSection from '../showcase/DatabaseSchemaSection';
import QnASection from '../showcase/QnASection';
import { GloryFighter } from '../../types';

export const ShowcaseView: React.FC = () => {
    const [scoutedFighter, setScoutedFighter] = useState<GloryFighter | null>(null);

    return React.createElement('div', { className: 'h-full w-full overflow-y-auto bg-slate-900 text-slate-200' },
        React.createElement(Header, null),
        React.createElement('main', { className: 'container mx-auto px-4 sm:px-6 lg:px-8' },
            React.createElement(HeroSection, null),
            React.createElement(PillarsSection, null),
            React.createElement(FighterForge, { onFighterScouted: setScoutedFighter }),
            scoutedFighter && React.createElement(SimulationDashboard, { fighter: scoutedFighter }),
            React.createElement(FutureTechSection, {
                title: "Future Technology",
                subtitle: "Voice Synthesis & Dynamic Commentary",
                description: "Our roadmap includes integrating real-time voice synthesis for characters and dynamic, AI-generated commentary for events. Imagine hearing press conference answers in your celebrity's unique voice or listening to commentators react to a championship match as it unfolds, all created dynamically by the engine.",
                imageUrl: "https://placehold.co/600x400/1e293b/06b6d4?text=AI+Voice+Synthesis"
            }),
            React.createElement(DatabaseSchemaSection, null),
            React.createElement(QnASection, null)
        )
    );
};
