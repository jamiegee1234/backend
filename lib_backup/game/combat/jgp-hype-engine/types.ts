
export interface FightInput {
  fighterA: string;
  fighterB: string;
  winner: 'fighterA' | 'fighterB' | 'draw';
  outcome: string;
  eventSize: string;
  controversyLevel: string;
}

export interface SocialPost {
  username: string;
  post: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface KPIs {
  reputationChange: number;
  ppvInterestScore: number;
  socialReachMultiplier: number;
  scandalImpactScore: number;
}

export interface GeneratedOutput {
  headlines: string[];
  socialMediaBuzz: SocialPost[];
  pressConferenceSnippet: string;
  scandalNarrative: string;
  kpis: KPIs;
}
