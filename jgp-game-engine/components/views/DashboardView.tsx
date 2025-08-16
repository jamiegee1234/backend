import React from 'react';
import { GameEngine } from '../../hooks/useGameEngine';
import { ProjectCard } from '../ProjectCard';
import { ChartPieIcon, ServerStackIcon, SparklesIcon, RectangleGroupIcon } from '../Icons';
import { BuildStatus } from '../../types';

interface DashboardViewProps {
  engine: GameEngine;
  setCurrentView: (view: any) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 flex items-center space-x-4">
    <div className="bg-slate-700 p-3 rounded-full">
        {icon}
    </div>
    <div>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const getStatusIndicator = (status: BuildStatus) => {
    switch (status) {
        case BuildStatus.SUCCESS: return 'bg-green-500';
        case BuildStatus.FAILED: return 'bg-red-500';
        case BuildStatus.COMPILING: return 'bg-yellow-500 animate-pulse';
        default: return 'bg-gray-500';
    }
};

export const DashboardView: React.FC<DashboardViewProps> = ({ engine, setCurrentView }) => {
  const { projects, builds, analytics } = engine;
  
  const featuredProjects = projects.slice(0, 3);
  const recentBuilds = builds.slice(0, 4);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">JGP Engine Dashboard</h1>
        <p className="text-lg text-gray-400 mt-1">Welcome back, developer. Let's create something amazing.</p>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`$${analytics.totalRevenue.toLocaleString()}`} 
          icon={<ChartPieIcon className="w-6 h-6 text-green-400" />} 
        />
        <StatCard 
          title="DAU" 
          value={analytics.dailyActiveUsers.toLocaleString()} 
          icon={<RectangleGroupIcon className="w-6 h-6 text-cyan-400" />} 
        />
        <StatCard 
          title="Total Projects" 
          value={projects.length} 
          icon={<RectangleGroupIcon className="w-6 h-6 text-blue-400" />} 
        />
        <StatCard 
          title="Recent Builds" 
          value={builds.length} 
          icon={<ServerStackIcon className="w-6 h-6 text-indigo-400" />} 
        />
      </div>
      
      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Featured Projects */}
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Featured Projects</h2>
            {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.map(project => (
                <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            ) : (
            <div className="text-center py-10 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-gray-400">No projects yet. Create your first one!</p>
            </div>
            )}
        </div>
        {/* Recent Activity */}
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Recent Builds</h2>
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 space-y-3">
                {recentBuilds.map(build => {
                    const project = projects.find(p => p.id === build.projectId);
                    return (
                        <div key={build.id} className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-3">
                                <span className={`w-3 h-3 rounded-full ${getStatusIndicator(build.status)}`}></span>
                                <div>
                                    <p className="font-semibold text-white">{project?.name || 'Unknown Project'}</p>
                                    <p className="text-xs text-gray-400">v{build.version} - {build.platform}</p>
                                </div>
                            </div>
                            <span className="text-xs text-gray-500">{new Date(build.date).toLocaleDateString()}</span>
                        </div>
                    )
                })}
            </div>

            <div 
                className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg p-6 text-white cursor-pointer hover:scale-105 transition-transform duration-300"
                onClick={() => setCurrentView('AI_HELPER')}
            >
                <div className="flex items-center space-x-3">
                    <SparklesIcon className="w-8 h-8"/>
                    <div>
                        <h3 className="font-bold text-lg">AI Helper</h3>
                        <p className="text-sm opacity-80">Stuck? Get help with code, design, or ideas.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};