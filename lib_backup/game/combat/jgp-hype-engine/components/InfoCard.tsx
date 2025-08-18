
import React from 'react';

interface InfoCardProps {
  title: string;
  icon: React.ReactNode;
  content: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, icon, content }) => {
  return (
    <div className="bg-gray-800/60 p-6 rounded-lg border border-gray-700 h-full">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed italic">"{content}"</p>
    </div>
  );
};
