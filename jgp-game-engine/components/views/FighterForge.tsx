import React, { useState } from 'react';
import { generateFighterProfile } from '../services/geminiService';
import { ForgeIcon, LoadingIcon, MoneyIcon, FameIcon, StaminaIcon, TechniqueIcon, PowerIcon, BrandIcon, FatigueIcon } from './Icons';

const FighterForge = (props) => {
    const { onFighterScouted } = props;
    const [fighter, setFighter] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScout = async () => {
        setIsLoading(true);
        setError(null);
        setFighter(null);
        try {
            const newFighter = await generateFighterProfile();
            setFighter(newFighter);
            onFighterScouted(newFighter);
        } catch (err) {
            setError("Failed to scout a new fighter. The talent agency might be on a break. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return React.createElement('section', { id: "forge", className: "my-16 md:my-24 text-center" },
        React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-center text-cyan-300 mb-4 tracking-widest uppercase" }, "Fighter Forge"),
        React.createElement('p', { className: "max-w-2xl mx-auto text-slate-400 mb-8" },
            "Showcasing the engine's AI-driven content generation. Click the button to scout a unique, new boxing prospect, complete with a full profile, backstory, and AI-generated portrait."
        ),
        React.createElement('button',
            {
                onClick: handleScout,
                disabled: isLoading,
                className: "bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-cyan-400 transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:scale-100 flex items-center justify-center mx-auto"
            },
            isLoading && React.createElement(LoadingIcon),
            React.createElement('span', { className: "ml-2" }, isLoading ? "Scouting..." : "Scout New Prospect")
        ),
        React.createElement('div', { className: "mt-12 min-h-[500px] flex items-center justify-center" },
            isLoading && React.createElement(LoadingPlaceholder),
            error && React.createElement('p', { className: "text-red-400 bg-red-900/20 border border-red-500/30 rounded-lg p-4" }, error),
            fighter && React.createElement(FighterCard, { fighter: fighter }),
            !isLoading && !fighter && !error && React.createElement(InitialPlaceholder)
        )
    );
};

const FighterCard = (props) => {
    const { fighter } = props;
    return React.createElement('div', { className: "w-full max-w-4xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-2xl shadow-cyan-950/50 overflow-hidden animate-fade-in" },
        React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-5" },
            React.createElement('div', { className: "md:col-span-2" },
                React.createElement('img', { src: fighter.portraitUrl, alt: `Portrait of ${fighter.name}`, className: "w-full h-full object-cover" })
            ),
            React.createElement('div', { className: "md:col-span-3 p-6 md:p-8" },
                React.createElement('div', { className: 'flex justify-between items-start' },
                    React.createElement('div', null,
                        React.createElement('h3', { className: "text-3xl font-orbitron font-bold text-cyan-300" }, fighter.name),
                        React.createElement('p', { className: "text-slate-400 mb-4" }, `${fighter.nationality} • ${fighter.age} years old`)
                    ),
                    React.createElement('span', { className: "bg-cyan-500/10 text-cyan-300 text-xs font-bold px-3 py-1.5 rounded-full" }, fighter.careerStage)
                ),
                
                React.createElement('div', { className: "bg-slate-900/50 rounded-lg p-4 mb-4" },
                    React.createElement('h4', { className: "font-bold text-slate-300 mb-2" }, "Tale of the Tape"),
                    React.createElement('div', { className: "grid grid-cols-2 gap-2 text-sm" },
                        React.createElement('div', null, React.createElement('span', { className: "font-semibold text-slate-400" }, "Weight Class:"), ' ', React.createElement('span', { className: "text-white" }, fighter.weightClass)),
                        React.createElement('div', null, React.createElement('span', { className: "font-semibold text-slate-400" }, "Style:"), ' ', React.createElement('span', { className: "text-white" }, fighter.style))
                    )
                ),

                React.createElement('div', { className: "mb-4" },
                    React.createElement('h4', { className: "font-bold text-slate-300 mb-2" }, "Attributes"),
                    React.createElement('div', { className: "flex flex-wrap gap-2" },
                        fighter.strengths.map(s => React.createElement('span', { key: s, className: "bg-green-500/20 text-green-300 text-xs font-semibold px-2.5 py-1 rounded-full" }, s)),
                        fighter.weaknesses.map(s => React.createElement('span', { key: s, className: "bg-red-500/20 text-red-300 text-xs font-semibold px-2.5 py-1 rounded-full" }, s))
                    )
                ),

                React.createElement('div', { className: "mb-4" },
                     React.createElement('h4', { className: "font-bold text-slate-300 mb-2" }, "Initial Stats"),
                     React.createElement('div', { className: "grid grid-cols-3 sm:grid-cols-4 gap-2 text-center" },
                        React.createElement(StatDisplay, { icon: React.createElement(FameIcon, { className: "w-6 h-6 mx-auto text-yellow-400" }), label: "Fame", value: fighter.stats.fame }),
                        React.createElement(StatDisplay, { icon: React.createElement(BrandIcon, { className: "w-6 h-6 mx-auto text-pink-400" }), label: "Brand", value: fighter.brand }),
                        React.createElement(StatDisplay, { icon: React.createElement(FatigueIcon, { className: "w-6 h-6 mx-auto text-orange-400" }), label: "Fatigue", value: fighter.fatigue }),
                        React.createElement(StatDisplay, { icon: React.createElement(MoneyIcon, { className: "w-6 h-6 mx-auto text-green-400" }), label: "Net Worth", value: `$${fighter.finances.netWorth.toLocaleString()}` })
                     )
                ),
                 React.createElement('div', { className: "mb-4" },
                     React.createElement('h4', { className: "font-bold text-slate-300 mb-2" }, "Core Skills"),
                     React.createElement('div', { className: "grid grid-cols-3 gap-2 text-center" },
                        React.createElement(StatDisplay, { icon: React.createElement(StaminaIcon, { className: "w-6 h-6 mx-auto text-blue-400" }), label: "Stamina", value: fighter.stats.stamina }),
                        React.createElement(StatDisplay, { icon: React.createElement(TechniqueIcon, { className: "w-6 h-6 mx-auto text-purple-400" }), label: "Technique", value: fighter.stats.technique }),
                        React.createElement(StatDisplay, { icon: React.createElement(PowerIcon, { className: "w-6 h-6 mx-auto text-red-400" }), label: "Power", value: fighter.stats.power })
                     )
                ),

                React.createElement('div', null,
                    React.createElement('h4', { className: "font-bold text-slate-300 mb-2" }, "Backstory"),
                    React.createElement('p', { className: "text-slate-400 text-sm leading-relaxed" }, fighter.backstory)
                )
            )
        )
    )
};

const StatDisplay = (props) => {
    const { icon, label, value } = props;
    return React.createElement('div', { className: "bg-slate-900/50 p-2 rounded-lg" },
        icon,
        React.createElement('p', { className: "text-xs text-slate-400 mt-1" }, label),
        React.createElement('p', { className: "font-bold text-white text-sm" }, value)
    )
};

const InitialPlaceholder = () => (
    React.createElement('div', { className: "text-center p-8 border-2 border-dashed border-slate-700 rounded-xl max-w-md mx-auto" },
        React.createElement('div', { className: "mx-auto w-24 h-24 flex items-center justify-center" },
            React.createElement(ForgeIcon)
        ),
        React.createElement('h3', { className: "text-xl font-bold text-slate-300 mt-4" }, "The Forge is Ready"),
        React.createElement('p', { className: "text-slate-500 mt-2" }, "Click \"Scout New Prospect\" to generate your first AI-powered fighter profile.")
    )
);

const LoadingPlaceholder = () => (
     React.createElement('div', { className: "w-full max-w-4xl bg-slate-800/50 border border-slate-700/50 rounded-xl shadow-lg overflow-hidden animate-pulse" },
        React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-5" },
            React.createElement('div', { className: "md:col-span-2 bg-slate-700 h-96 md:h-auto min-h-[500px]" }),
            React.createElement('div', { className: "md:col-span-3 p-6 md:p-8 space-y-4" },
                React.createElement('div', { className: "h-8 bg-slate-700 rounded w-3/4" }),
                React.createElement('div', { className: "h-4 bg-slate-700 rounded w-1/2" }),
                React.createElement('div', { className: "h-20 bg-slate-700/50 rounded mt-4" }),
                React.createElement('div', { className: "h-12 bg-slate-700/50 rounded" }),
                 React.createElement('div', { className: "h-20 bg-slate-700/50 rounded" }),
                React.createElement('div', { className: "space-y-2 pt-4" },
                    React.createElement('div', { className: "h-4 bg-slate-700 rounded" }),
                    React.createElement('div', { className: "h-4 bg-slate-700 rounded" })
                )
            )
        )
    )
);

export default FighterForge;