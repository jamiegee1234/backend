import React from 'react';

const FutureTechSection = (props) => {
  const { title, subtitle, description, imageUrl } = props;
  return React.createElement('section', { id: "future", className: "my-16 md:my-24" },
    React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center" },
      React.createElement('div', { className: "order-2 md:order-1" },
        React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-cyan-300 mb-4 tracking-widest uppercase" }, title),
        React.createElement('h3', { className: "text-xl text-slate-300 font-semibold mb-4" }, subtitle),
        React.createElement('p', { className: "text-slate-400 leading-relaxed" },
          description
        )
      ),
      React.createElement('div', { className: "order-1 md:order-2" },
        React.createElement('img', { src: imageUrl, alt: "Future Technology Concept Art", className: "rounded-lg shadow-2xl shadow-cyan-500/10 object-cover aspect-video" })
      )
    )
  );
};

export default FutureTechSection;
