import React from 'react';
import { Project, ProjectStatus } from '../types';

interface ProjectCardProps {
  project: Project;
}

const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
        case ProjectStatus.RELEASED:
            return 'bg-green-500';
        case ProjectStatus.IN_DEVELOPMENT:
            return 'bg-blue-500';
        case ProjectStatus.ALPHA:
        case ProjectStatus.BETA:
            return 'bg-yellow-500';
        case ProjectStatus.ON_HOLD:
            return 'bg-gray-500';
        default:
            return 'bg-slate-500';
    }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const { name, genre, status, thumbnailUrl, description } = project;

    return (
        <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1">
            <img src={thumbnailUrl} alt={`${name} thumbnail`} className="w-full h-48 object-cover" />
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-bold text-white">{name}</h3>
                        <p className="text-sm text-blue-400">{genre}</p>
                    </div>
                     <span className={`text-xs text-white font-bold py-1 px-3 rounded-full ${getStatusColor(status)}`}>
                        {status}
                    </span>
                </div>
                <p className="text-sm text-gray-400 mt-3 h-20 overflow-hidden">{description}</p>
            </div>
        </div>
    );
};