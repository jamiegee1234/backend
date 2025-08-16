import React, { useState } from 'react';
import { GameEngine } from '../../hooks/useGameEngine';
import { Modal } from '../Modal';
import { Build, BuildStatus, Platform } from '../../types';
import { PlusCircleIcon, ServerStackIcon } from '../Icons';

interface BuildsViewProps {
    engine: GameEngine;
}

const getStatusIndicator = (status: BuildStatus) => {
    switch (status) {
        case BuildStatus.SUCCESS: return <span className="text-xs font-bold py-1 px-2 rounded-full bg-green-500 text-white">Success</span>;
        case BuildStatus.FAILED: return <span className="text-xs font-bold py-1 px-2 rounded-full bg-red-500 text-white">Failed</span>;
        case BuildStatus.COMPILING: return <span className="text-xs font-bold py-1 px-2 rounded-full bg-yellow-500 text-black animate-pulse">Compiling</span>;
        case BuildStatus.PENDING: return <span className="text-xs font-bold py-1 px-2 rounded-full bg-gray-500 text-white">Pending</span>;
        default: return null;
    }
};

export const BuildsView: React.FC<BuildsViewProps> = ({ engine }) => {
    const { builds, projects, scheduleBuild } = engine;
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form state
    const [projectId, setProjectId] = useState(projects[0]?.id || '');
    const [version, setVersion] = useState('0.1.0');
    const [platform, setPlatform] = useState<Platform>(Platform.PC);

    const handleScheduleBuild = (e: React.FormEvent) => {
        e.preventDefault();
        if (!projectId || !version || !platform) return;
        scheduleBuild(projectId, version, platform);
        setIsModalOpen(false);
        setVersion('0.1.0');
    };

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">Build Management</h1>
                    <p className="text-lg text-gray-400 mt-1">Compile, deploy, and manage your game builds for all platforms.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
                >
                    <PlusCircleIcon className="w-6 h-6" />
                    <span>Schedule Build</span>
                </button>
            </header>
            
            <div className="bg-slate-800 rounded-lg shadow-lg border border-slate-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-900">
                        <tr className="border-b border-slate-700">
                            <th className="p-4 text-sm font-semibold text-gray-300">Project</th>
                            <th className="p-4 text-sm font-semibold text-gray-300">Version</th>
                            <th className="p-4 text-sm font-semibold text-gray-300">Platform</th>
                            <th className="p-4 text-sm font-semibold text-gray-300">Date</th>
                            <th className="p-4 text-sm font-semibold text-gray-300 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {builds.length > 0 ? builds.map(build => {
                            const project = projects.find(p => p.id === build.projectId);
                            return (
                                <tr key={build.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                                    <td className="p-4 font-semibold text-white">{project?.name || 'Unknown Project'}</td>
                                    <td className="p-4 text-gray-300">{build.version}</td>
                                    <td className="p-4 text-gray-300">{build.platform}</td>
                                    <td className="p-4 text-gray-400 text-sm">{new Date(build.date).toLocaleString()}</td>
                                    <td className="p-4 text-center">{getStatusIndicator(build.status)}</td>
                                </tr>
                            )
                        }) : (
                             <tr>
                                <td colSpan={5} className="text-center p-8 text-gray-500">No builds scheduled yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule New Build">
                <form onSubmit={handleScheduleBuild} className="space-y-4">
                     <select value={projectId} onChange={e => setProjectId(e.target.value)} className="w-full bg-slate-700 text-white p-2 rounded" required>
                        <option value="">Select Project</option>
                        {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="text" value={version} onChange={e => setVersion(e.target.value)} placeholder="Version (e.g., 1.0.0)" className="w-full bg-slate-700 text-white p-2 rounded" required />
                        <select value={platform} onChange={e => setPlatform(e.target.value as Platform)} className="w-full bg-slate-700 text-white p-2 rounded" required>
                            {Object.values(Platform).map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                    
                    <div className="flex justify-end pt-4 mt-4 border-t border-slate-600">
                         <button type="submit" className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            <ServerStackIcon className="w-5 h-5"/>
                            <span>Start Build</span>
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};