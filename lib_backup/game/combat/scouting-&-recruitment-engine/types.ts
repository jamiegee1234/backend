export interface Sport {
    name: string;
    icon: React.ReactNode;
}

export interface Prospect {
    name: string;
    age: number;
    sport: string;
    country: string;
    backstory: string;
    stats: Record<string, number>;
    potentialRating: number; // A hidden score from 1-100
    scoutingSuccessChance: number;
    isSigned?: boolean;
}

export interface ScoutingParams {
    budget: number;
    location: string;
    eventType: string;
    sport: Sport;
}

export interface KPIs {
    scoutingROI: number;
    prospectSuccessRate: number;
    hiddenGemsDiscovered: number;
    prospectsSigned: number;
    totalScouted: number;
    [key: string]: number;
}

export interface ScoutingResult {
    successChance: number;
    tripSummary: string;
    discoveredProspects: Prospect[];
}

export interface KpiMeta {
    title: string;
    description: string;
    prefix?: string;
    suffix?: string;
}
