import React from "react";

const DecisionModal = ({ open, event, onPick }) => {
  if (!open || !event || event.type !== 'decision' || !event.payload) return null;

  const { title, description, options } = event.payload;

  return React.createElement('div', { className: "fixed inset-0 bg-black/80 backdrop-blur-sm grid place-items-center p-4 z-50 animate-fade-in" },
    React.createElement('div', { className: "w-full max-w-lg rounded-2xl bg-slate-900 border border-cyan-500/30 p-6 shadow-2xl shadow-cyan-500/20" },
      React.createElement('h3', { className: "text-2xl font-bold text-cyan-300 font-orbitron" }, title),
      React.createElement('p', { className: "text-slate-300 mt-2 mb-6" }, description),
      React.createElement('div', { className: "space-y-3" },
        options.map((option) => (
          React.createElement('button', { 
            key: option.id,
            onClick: () => onPick(option.id),
            className: "w-full text-left rounded-xl border border-slate-600 p-4 hover:bg-slate-800 hover:border-cyan-500 transition-all duration-200 group"
          },
            React.createElement('div', { className: "flex items-center justify-between" },
              React.createElement('span', { className: "font-bold text-white group-hover:text-cyan-300 transition-colors" }, option.label),
              option.odds && React.createElement('span', { className: "text-sm font-semibold text-slate-300" }, `Odds: ${(option.odds * 100) | 0}%`)
            ),
            option.preview && React.createElement('div', { className: "text-sm text-slate-400 mt-1" },
              "Preview: " + Object.entries(option.preview).map(([k, v]) => `${k} ${Number(v) > 0 ? '+' : ''}${v}`).join(" · ")
            )
          )
        ))
      )
    )
  );
};

export default DecisionModal;