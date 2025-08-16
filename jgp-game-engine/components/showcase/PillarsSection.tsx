import React from 'react';
import PillarCard from './PillarCard';
import { PersonaIcon, OracleIcon, AetherIcon, NexusIcon } from '../Icons';

const pillars = [
    {
        icon: React.createElement(PersonaIcon),
        title: "Persona Engine",
        description: "Utilizes generative AI to create deeply simulated personalities, backstories, and evolving traits for every character, ensuring no two careers are the same."
    },
    {
        icon: React.createElement(OracleIcon),
        title: "Oracle Event System",
        description: "A dynamic, AI-driven narrative engine that generates emergent storylines, career opportunities, and personal dilemmas based on character actions and world state."
    },
    {
        icon: React.createElement(AetherIcon),
        title: "Aether-Market Simulation",
        description: "Models real-time economic and cultural trends, affecting marketability, contract values, and public perception. Stay ahead of the curve or fall behind."
    },
    {
        icon: React.createElement(NexusIcon),
        title: "Nexus Relationship Web",
        description: "Manages complex relationships between characters, including rivalries, friendships, and professional networks that impact career progression and story events."
    }
];

const PillarsSection = () => {
    return React.createElement('section', { id: 'pillars', className: 'my-16 md:my-24' },
        React.createElement('div', { className: 'text-center' },
            React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-cyan-300 mb-4 tracking-widest uppercase" }, "Core Pillars"),
            React.createElement('p', { className: "max-w-3xl mx-auto text-slate-400 mb-12" }, 'Glory Management is built on four foundational systems that work together to create a dynamic and deeply engaging simulation experience.')
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8' },
            pillars.map(pillar => React.createElement(PillarCard, { key: pillar.title, ...pillar }))
        )
    );
};

export default PillarsSection;
