import React, { useState } from 'react';
import { GameEngine } from '../../hooks/useGameEngine';
import { ProjectCard } from '../ProjectCard';
import { Modal } from '../Modal';
import { PlusCircleIcon, ArrowPathIcon } from '../Icons';
import { generateGameConceptWithAI } from '../../services/geminiService';

interface ProjectsViewProps {
  engine: GameEngine;
}

interface NewProjectState {
    name: string;
    genre: string;
    description: string;
    theme: string; // For AI generation
}

const initialFormState: NewProjectState = {
    name: '',
    genre: 'RPG',
    description: '',
    theme: 'Sci-Fi',
};

export const ProjectsView: React.FC<ProjectsViewProps> = ({ engine }) => {
  const { projects, addProject } = engine;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState<NewProjectState>(initialFormState);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewProject(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.genre || !newProject.description) return;
    addProject({
        name: newProject.name,
        genre: newProject.genre,
        description: newProject.description,
    });
    setIsModalOpen(false);
    setNewProject(initialFormState);
  };
  
  const handleAIGenerate = async () => {
      setIsGenerating(true);
      try {
        const aiConcept = await generateGameConceptWithAI(newProject.genre, newProject.theme);
        setNewProject(prev => ({
            ...prev,
            name: aiConcept.name,
            description: aiConcept.description,
        }));
      } catch (error) {
        console.error("Failed to generate project concept", error);
      } finally {
        setIsGenerating(false);
      }
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Project Management</h1>
            <p className="text-lg text-gray-400 mt-1">Manage all your game development projects from one place.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
        >
          <PlusCircleIcon className="w-6 h-6" />
          <span>New Project</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project">
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-slate-700/50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-white">AI Concept Generator</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <select name="genre" value={newProject.genre} onChange={handleInputChange} className="w-full bg-slate-700 text-white p-2 rounded">
                        <option>RPG</option><option>Action</option><option>Strategy</option><option>Simulation</option><option>Puzzle</option>
                    </select>
                     <select name="theme" value={newProject.theme} onChange={handleInputChange} className="w-full bg-slate-700 text-white p-2 rounded">
                        <option>Sci-Fi</option><option>Fantasy</option><option>Cyberpunk</option><option>Horror</option><option>Historical</option>
                    </select>
                    <button type="button" onClick={handleAIGenerate} disabled={isGenerating} className="flex items-center justify-center space-x-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded disabled:bg-slate-500">
                        {isGenerating ? <ArrowPathIcon className="w-5 h-5 animate-spin"/> : <ArrowPathIcon className="w-5 h-5"/>}
                        <span>{isGenerating ? 'Generating...' : 'Generate'}</span>
                    </button>
                </div>
            </div>
            
            <div className="pt-4 mt-4 border-t border-slate-600 space-y-4">
                <input type="text" name="name" value={newProject.name} onChange={handleInputChange} placeholder="Project Name" className="w-full bg-slate-700 text-white p-2 rounded" required/>
                <textarea name="description" value={newProject.description} onChange={handleInputChange} placeholder="Project Description" className="w-full bg-slate-700 text-white p-2 rounded h-24" required/>
            </div>

            <div className="flex justify-end pt-4 mt-4 border-t border-slate-600">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Create Project
                </button>
            </div>
        </form>
      </Modal>
    </div>
  );
};