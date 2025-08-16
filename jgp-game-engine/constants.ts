import { Project, Build, Analytics, ProjectStatus, Platform, BuildStatus, Transaction } from './types';
import { v4 as uuidv4 } from 'uuid';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: "Project Nebula",
    genre: "Sci-Fi RPG",
    description: "An open-world RPG set in a sprawling galaxy, where player choices shape the destiny of empires.",
    status: ProjectStatus.IN_DEVELOPMENT,
    thumbnailUrl: "https://placehold.co/600x400/1e293b/7dd3fc?text=Project+Nebula",
  },
  {
    id: 'proj-2',
    name: "Cyber Runners",
    genre: "Action Roguelike",
    description: "A fast-paced roguelike where players dash through a cyberpunk city, upgrading their abilities with each run.",
    status: ProjectStatus.RELEASED,
    thumbnailUrl: "https://placehold.co/600x400/1e293b/f471b5?text=Cyber+Runners",
  },
  {
    id: 'proj-3',
    name: "Echoes of Valor",
    genre: "Fantasy Strategy",
    description: "A turn-based strategy game where players command mythical armies in a war-torn fantasy realm.",
    status: ProjectStatus.ALPHA,
    thumbnailUrl: "https://placehold.co/600x400/1e293b/facc15?text=Echoes+of+Valor",
  },
];

export const INITIAL_BUILDS: Build[] = [
    {
        id: uuidv4(),
        projectId: 'proj-2',
        version: '1.2.5',
        platform: Platform.PC,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: BuildStatus.SUCCESS,
    },
    {
        id: uuidv4(),
        projectId: 'proj-3',
        version: '0.3.1',
        platform: Platform.PC,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        status: BuildStatus.SUCCESS,
    },
    {
        id: uuidv4(),
        projectId: 'proj-1',
        version: '0.1.0',
        platform: Platform.CONSOLE,
        date: new Date().toISOString(),
        status: BuildStatus.COMPILING,
    }
];

const initialTransactions: Transaction[] = [
    { id: uuidv4(), description: "Initial Revenue from Cyber Runners", amount: 125000, type: 'income', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    { id: uuidv4(), description: "Server Costs", amount: 5000, type: 'expense', date: new Date().toISOString() },
];

export const INITIAL_ANALYTICS: Analytics = {
    dailyActiveUsers: 15230,
    monthlyActiveUsers: 89400,
    totalRevenue: initialTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    transactions: initialTransactions,
};