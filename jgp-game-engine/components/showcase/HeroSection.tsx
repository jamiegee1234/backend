import React from 'react';

const HeroSection = () => {
  return React.createElement('section', { className: "text-center py-16 md:py-24" },
    React.createElement('div', { 
      className: "absolute inset-0 top-0 h-full bg-slate-900 z-0",
      style: {
        backgroundImage: 'radial-gradient(circle at top, rgba(0, 255, 255, 0.1), transparent 40%)',
      }
    }),
    React.createElement('div', { className: "relative z-10" },
      React.createElement('h1', { className: "text-5xl md:text-7xl font-bold tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-br from-white to-cyan-400 font-orbitron" },
        'GLORY MANAGEMENT'
      ),
      React.createElement('p', { className: "mt-4 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto" },
        'The ultimate game engine for creating immersive management simulations for actors, musicians, athletes, and internet superstars.'
      ),
      React.createElement('div', { className: "mt-8 flex justify-center gap-4" },
        React.createElement('a',
          {
            href: "#pillars",
            className: "bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-cyan-400 transition-transform transform hover:scale-105"
          },
          'Explore Core Features'
        ),
        React.createElement('a',
          {
            href: "#qna",
            className: "bg-transparent border-2 border-slate-500 text-slate-300 font-bold py-3 px-8 rounded-full hover:bg-slate-800 hover:border-slate-400 transition-all"
          },
          'Ask G.M.'
        )
      )
    )
  );
};

export default HeroSection;
