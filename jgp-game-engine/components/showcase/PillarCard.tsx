import React from 'react';

const PillarCard = (props) => {
  const { title, description, icon } = props;
  return React.createElement('div', { className: "bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-6 flex flex-col items-start hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-slate-950/50" },
    React.createElement('div', { className: "mb-4" },
      icon
    ),
    React.createElement('h3', { className: "text-xl font-bold font-orbitron text-cyan-300 mb-2" }, title),
    React.createElement('p', { className: "text-slate-400 leading-relaxed" },
      description
    )
  );
};

export default PillarCard;
