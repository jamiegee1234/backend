import React, { useState, useCallback } from 'react';
import { DashboardView } from './components/views/DashboardView';
import { ProjectsView } from './components/views/ProjectsView';
import { BuildsView } from './components/views/BuildsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { AIHelperView } from './components/views/AIHelperView';
import { ShowcaseView } from './components/views/ShowcaseView';
import { HomeIcon, RectangleGroupIcon, ServerStackIcon, ChartPieIcon, SparklesIcon, FireIcon } from './components/Icons';
import { useGameEngine } from './hooks/useGameEngine';

type View = 'DASHBOARD' | 'PROJECTS' | 'BUILDS' | 'ANALYTICS' | 'AI_HELPER' | 'SHOWCASE';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const engine = useGameEngine();

  const renderView = useCallback(() => {
    switch (currentView) {
      case 'DASHBOARD':
        return <DashboardView engine={engine} setCurrentView={setCurrentView} />;
      case 'PROJECTS':
        return <ProjectsView engine={engine} />;
      case 'BUILDS':
        return <BuildsView engine={engine} />;
      case 'ANALYTICS':
        return <AnalyticsView engine={engine} />;
      case 'AI_HELPER':
        return <AIHelperView />;
      case 'SHOWCASE':
        return <ShowcaseView />;
      default:
        return <DashboardView engine={engine} setCurrentView={setCurrentView} />;
    }
  }, [currentView, engine]);

  const NavItem: React.FC<{ view: View; label: string; icon: React.ReactNode }> = ({ view, label, icon }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center space-x-3 px-4 py-3 w-full text-left rounded-lg transition-all duration-200 ${
        currentView === view
          ? 'bg-blue-600 text-white shadow-lg'
          : 'text-gray-400 hover:bg-slate-700 hover:text-white'
      }`}
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-900 font-sans">
      {/* Sidebar Navigation */}
      <nav className="w-64 bg-slate-800 p-4 flex flex-col justify-between border-r border-slate-700">
        <div>
          <div className="flex items-center space-x-3 p-4 mb-6">
             <svg className="w-10 h-10 text-blue-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h1 className="text-xl font-bold text-white whitespace-nowrap">JGP Game Engine</h1>
          </div>
          <div className="space-y-2">
            <NavItem view="DASHBOARD" label="Dashboard" icon={<HomeIcon className="w-6 h-6" />} />
            <NavItem view="PROJECTS" label="Projects" icon={<RectangleGroupIcon className="w-6 h-6" />} />
            <NavItem view="BUILDS" label="Builds" icon={<ServerStackIcon className="w-6 h-6" />} />
            <NavItem view="ANALYTICS" label="Analytics" icon={<ChartPieIcon className="w-6 h-6" />} />
            <NavItem view="AI_HELPER" label="AI Helper" icon={<SparklesIcon className="w-6 h-6" />} />
            <NavItem view="SHOWCASE" label="Showcase" icon={<FireIcon className="w-6 h-6" />} />
          </div>
        </div>
        <div className="text-center text-xs text-gray-500">
          <p>v2.1.0</p>
          <p>Glory Demo Integrated</p>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;