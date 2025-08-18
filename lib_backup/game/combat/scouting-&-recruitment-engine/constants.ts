
import React from 'react';
import type { KpiMeta } from './types';

// Heroicons replacement - converted to React.createElement to be valid in a .ts file
const BasketballIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-8h10M5 12a7 7 0 017-7m0 14a7 7 0 007-7" })
    )
);
const FootballIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" }),
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m-5 5l2 2 4-4" })
    )
);
const MMAIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 10V3L4 14h7v7l9-11h-7z" })
    )
);
const RugbyIcon = () => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 14l9-5-9-5-9 5 9 5z" }),
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 14l6.16-3.422A12.005 12.005 0 0112 21.05a12.005 12.005 0 01-6.16-10.472L12 14z" })
    )
);


export const SPORTS = [
    { name: 'Basketball', icon: React.createElement(BasketballIcon) },
    { name: 'Football', icon: React.createElement(FootballIcon) },
    { name: 'MMA', icon: React.createElement(MMAIcon) },
    { name: 'Rugby', icon: React.createElement(RugbyIcon) },
];

export const LOCATIONS = ['USA', 'Brazil', 'Canada', 'Australia', 'UK', 'Japan', 'Nigeria'];
export const EVENT_TYPES = ['Nationals', 'Olympics Trials', 'Youth Academy Showcase', 'Regional Championship'];

export const STAT_METRICS = {
    'Basketball': ['Agility', 'Vertical', 'Shooting', 'Stamina'],
    'Football': ['Speed', 'Strength', 'Tackling', 'Passing'],
    'MMA': ['Striking', 'Grappling', 'Submissions', 'Endurance'],
    'Rugby': ['Power', 'Speed', 'Handling', 'Tackling'],
};

export const KPI_META: Record<string, KpiMeta> = {
    scoutingROI: { title: 'Scouting ROI', prefix: '$', description: 'Return on investment from scouting expenses.' },
    prospectSuccessRate: { title: 'Success Rate', suffix: '%', description: '% of scouted prospects who get signed.' },
    hiddenGemsDiscovered: { title: 'Hidden Gems Found', description: 'High-potential prospects discovered.' },
    prospectsSigned: { title: 'Prospects Signed', description: 'Total number of prospects signed to contracts.'},
    totalScouted: { title: 'Total Scouted', description: 'Total number of prospects discovered.' },
};