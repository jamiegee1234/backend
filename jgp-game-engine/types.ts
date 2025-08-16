export enum ProjectStatus {
  IN_DEVELOPMENT = "In Development",
  ALPHA = "Alpha",
  BETA = "Beta",
  RELEASED = "Released",
  ON_HOLD = "On Hold",
}

export enum Platform {
    PC = "PC",
    CONSOLE = "Console",
    MOBILE = "Mobile",
    VR = "VR",
}

export enum BuildStatus {
    PENDING = "Pending",
    COMPILING = "Compiling",
    SUCCESS = "Success",
    FAILED = "Failed",
}

export interface Project {
  id: string;
  name: string;
  genre: string;
  description: string;
  status: ProjectStatus;
  thumbnailUrl: string;
}

export interface Build {
    id: string;
    projectId: string;
    version: string;
    platform: Platform;
    date: string;
    status: BuildStatus;
}

export interface Analytics {
    dailyActiveUsers: number;
    monthlyActiveUsers: number;
    totalRevenue: number;
    transactions: Transaction[];
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// Types for Glory Management Showcase
export interface GloryFighter {
  name: string;
  age: number;
  nationality: string;
  portraitUrl: string;
  backstory: string;
  careerStage: string;
  weightClass: string;
  style: string;
  strengths: string[];
  weaknesses: string[];
  stats: {
    fame: number;
    stamina: number;
    technique: number;
    power: number;
  };
  finances: {
    netWorth: number;
    weeklyIncome: number;
    weeklyExpenses: number;
    cashRunway: number | typeof Infinity;
  };
  brand: number;
  fatigue: number;
  injuryRisk: number;
}

export interface SimulationEvent {
  id: string;
  type: 'decision' | 'positive' | 'negative' | 'neutral';
  status: 'queued' | 'awaiting_choice' | 'resolved' | 'done';
  week: number;
  description: string;
  payload?: any;
  chosen?: string;
  success?: boolean;
  outcome?: any;
}
