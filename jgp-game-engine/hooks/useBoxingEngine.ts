import { useState, useCallback } from 'react';
import { Project, Build, Analytics, Platform, BuildStatus, Transaction, ProjectStatus } from '../types';
import { INITIAL_PROJECTS, INITIAL_BUILDS, INITIAL_ANALYTICS } from '../constants';
import { v4 as uuidv4 } from 'uuid';

export const useGameEngine = () => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [builds, setBuilds] = useState<Build[]>(INITIAL_BUILDS);
  const [analytics, setAnalytics] = useState<Analytics>(INITIAL_ANALYTICS);

  const addProject = useCallback((project: Omit<Project, 'id' | 'status' | 'thumbnailUrl'>) => {
    const newProject: Project = {
      ...project,
      id: uuidv4(),
      status: ProjectStatus.IN_DEVELOPMENT,
      thumbnailUrl: `https://placehold.co/600x400/1e293b/ffffff?text=${project.name.replace(/\s/g, '+')}`,
    };
    setProjects(prev => [newProject, ...prev]);
  }, []);

  const scheduleBuild = useCallback((projectId: string, version: string, platform: Platform) => {
    const newBuild: Build = {
      id: uuidv4(),
      projectId,
      version,
      platform,
      date: new Date().toISOString(),
      status: BuildStatus.PENDING,
    };
    setBuilds(prev => [newBuild, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    
    // Simulate build process
    setTimeout(() => {
        setBuilds(prev => prev.map(b => b.id === newBuild.id ? {...b, status: BuildStatus.COMPILING} : b))
    }, 2000);

    setTimeout(() => {
        setBuilds(prev => prev.map(b => b.id === newBuild.id ? {...b, status: Math.random() > 0.1 ? BuildStatus.SUCCESS : BuildStatus.FAILED} : b))
    }, 8000);

    // Add a small expense for the build server
    setAnalytics(prev => {
        const buildCost = 50; // Example cost
        const newTransaction: Transaction = {
            id: uuidv4(),
            description: `Build cost for v${version}`,
            amount: buildCost,
            type: 'expense',
            date: new Date().toISOString(),
        };
        return {
            ...prev,
            totalRevenue: prev.totalRevenue, // Assuming builds don't generate direct revenue
            transactions: [newTransaction, ...prev.transactions],
        };
    });

  }, []);

  return {
    projects,
    builds,
    analytics,
    addProject,
    scheduleBuild,
  };
};

export type GameEngine = ReturnType<typeof useGameEngine>;