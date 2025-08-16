import React from 'react';

const Header = () => {
  return React.createElement('header', { className: "py-4 px-4 sm:px-6 md:px-8 border-b border-slate-700/50 backdrop-blur-sm sticky top-0 z-50 bg-slate-900/80" },
    React.createElement('div', { className: "container mx-auto flex justify-between items-center" },
      React.createElement('h1', { className: "text-xl md:text-2xl font-bold tracking-wider text-white uppercase font-orbitron" },
        'Glory ',
        React.createElement('span', { className: "text-cyan-400" }, 'M'),
        'anagement'
      ),
      React.createElement('nav', { className: "hidden md:flex space-x-6" },
        React.createElement('a', { href: "#pillars", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Pillars'),
        React.createElement('a', { href: "#forge", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Forge'),
        React.createElement('a', { href: "#simulation", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Simulation'),
        React.createElement('a', { href: "#future", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Technology'),
        React.createElement('a', { href: "#schema", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Schema'),
        React.createElement('a', { href: "#qna", className: "text-slate-300 hover:text-cyan-400 transition-colors" }, 'Q&A')
      ),
      React.createElement('div', { className: "md:hidden" }
        // Mobile menu could be added here
      )
    )
  );
};

export default Header;
