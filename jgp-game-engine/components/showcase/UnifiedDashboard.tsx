import React from 'react';
import { CalendarIcon, CheckCircleIcon, XCircleIcon, InfoCircleIcon, ChoiceIcon, FameIcon, MoneyIcon, StaminaIcon, PowerIcon, TechniqueIcon, BrandIcon, InjuryRiskIcon, FatigueIcon, CashIcon } from '../Icons';
import { GloryFighter, SimulationEvent } from '../../types';

const EventIcon = (props) => {
  const { type } = props;
  switch (type) {
    case 'positive': return React.createElement(CheckCircleIcon);
    case 'negative': return React.createElement(XCircleIcon);
    case 'neutral': return React.createElement(InfoCircleIcon);
    case 'decision': return React.createElement(ChoiceIcon);
    case 'resolved': return React.createElement(CheckCircleIcon);
    default: return React.createElement(InfoCircleIcon);
  }
};

const formatStat = (key, value) => {
    if (key.toLowerCase().includes('money') || key.toLowerCase().includes('worth') || key.toLowerCase().includes('income') || key.toLowerCase().includes('expenses')) {
        return `$${value.toLocaleString()}`;
    }
    if (value === Infinity) {
        return '∞';
    }
    return value.toLocaleString();
};

const StatCard = ({ icon, label, value, color }) => (
    React.createElement('div', { className: 'text-center p-2 bg-slate-900/50 rounded-lg' },
        React.createElement('div', { className: `w-7 h-7 mx-auto flex items-center justify-center ${color}` }, icon),
        React.createElement('div', { className: 'mt-1 font-bold text-white text-lg' }, value),
        React.createElement('div', { className: 'text-xs text-slate-400 capitalize' }, label)
    )
);

const ProgressBar = ({ label, value, color, icon }) => (
    React.createElement('div', null,
        React.createElement('div', { className: 'flex justify-between items-center mb-1' },
            React.createElement('label', { className: 'text-sm font-medium text-slate-300 flex items-center gap-2' }, icon, label),
            React.createElement('span', { className: 'text-sm font-medium text-slate-300' }, `${value}%`)
        ),
        React.createElement('div', { className: 'w-full bg-slate-700 rounded-full h-2.5' },
            React.createElement('div', { className: `h-2.5 rounded-full ${color}`, style: { width: `${value}%` } })
        )
    )
);


const UnifiedDashboard = ({ fighter, week, events, eventLogRef }) => {
  const { name, stats, careerStage, finances, brand, fatigue, injuryRisk } = fighter;

  const statConfig = [
    { key: 'fame', icon: React.createElement(FameIcon, { className: 'w-5 h-5'}), value: stats.fame, color: 'text-yellow-400' },
    { key: 'stamina', icon: React.createElement(StaminaIcon, { className: 'w-5 h-5'}), value: stats.stamina, color: 'text-blue-400' },
    { key: 'technique', icon: React.createElement(TechniqueIcon, { className: 'w-5 h-5'}), value: stats.technique, color: 'text-purple-400' },
    { key: 'power', icon: React.createElement(PowerIcon, { className: 'w-5 h-5'}), value: stats.power, color: 'text-red-400' },
  ];

  const financialConfig = [
      { key: 'Net Worth', icon: React.createElement(MoneyIcon, { className: 'w-5 h-5'}), value: formatStat('netWorth', finances.netWorth), color: 'text-green-400' },
      { key: 'Cash Runway', icon: React.createElement(CashIcon), value: `${formatStat('cashRunway', finances.cashRunway)}w`, color: finances.cashRunway < 8 ? 'text-red-400' : 'text-teal-400' },
      { key: 'Weekly Income', icon: React.createElement(MoneyIcon, { className: 'w-5 h-5'}), value: formatStat('income', finances.weeklyIncome), color: 'text-green-400/80' },
      { key: 'Weekly Expenses', icon: React.createElement(MoneyIcon, { className: 'w-5 h-5'}), value: formatStat('expenses', finances.weeklyExpenses), color: 'text-red-400/80' },
  ];

  const sortedEvents = [...events].sort((a,b) => b.week - a.week);

  return React.createElement('div', { className: "max-w-5xl mx-auto bg-slate-800/50 border border-slate-700/50 rounded-lg shadow-2xl shadow-slate-950/50 overflow-hidden" },
    React.createElement('div', { className: 'p-4 bg-slate-900/40 border-b border-slate-700/50' },
      React.createElement('div', { className: 'flex justify-between items-center' },
        React.createElement('div', null,
            React.createElement('h3', { className: "text-2xl font-orbitron font-bold text-cyan-300" }, name),
            React.createElement('p', { className: 'text-cyan-400 font-semibold' }, careerStage)
        ),
         React.createElement('span', { className: `text-xs font-bold px-3 py-1.5 rounded-full ${fighter.finances.netWorth > 0 ? 'bg-green-500/10 text-green-300' : 'bg-red-500/10 text-red-300'}` }, 
          `Net Worth: ${formatStat('netWorth', finances.netWorth)}`
        )
      )
    ),
    
    // Panels
    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-700/50' },
        React.createElement('div', { className: 'p-4 bg-slate-800' },
            React.createElement('h4', { className: 'text-lg font-orbitron text-slate-200 mb-3' }, "Financial Summary"),
            React.createElement('div', { className: "grid grid-cols-2 gap-3" },
                financialConfig.map(config => React.createElement(StatCard, { key: config.key, icon: config.icon, label: config.key, value: config.value, color: config.color }))
            )
        ),
        React.createElement('div', { className: 'p-4 bg-slate-800' },
             React.createElement('h4', { className: 'text-lg font-orbitron text-slate-200 mb-3' }, "Career Status"),
             React.createElement('div', { className: 'space-y-3' },
                React.createElement(ProgressBar, { label: "Brand", value: brand, color: 'bg-pink-500', icon: React.createElement(BrandIcon, null) }),
                React.createElement(ProgressBar, { label: "Fatigue", value: fatigue, color: 'bg-orange-500', icon: React.createElement(FatigueIcon, null) }),
                React.createElement(ProgressBar, { label: "Injury Risk", value: injuryRisk, color: 'bg-red-600', icon: React.createElement(InjuryRiskIcon, null) })
            )
        )
    ),

    React.createElement('div', { className: 'p-4 bg-slate-800 border-t border-slate-700/50' },
        React.createElement('h4', { className: 'text-lg font-orbitron text-slate-200 mb-3' }, "Core Attributes"),
        React.createElement('div', { className: "grid grid-cols-2 md:grid-cols-4 gap-3" },
            statConfig.map(config => React.createElement(StatCard, { key: config.key, icon: config.icon, label: config.key, value: config.value, color: config.color }))
        )
    ),

    React.createElement('div', { className: "h-96 overflow-y-auto p-4 bg-slate-900/30", ref: eventLogRef },
      React.createElement('div', { className: "space-y-3" },
        sortedEvents.length === 0 && (
            React.createElement('div', { className: "text-center text-slate-500 pt-16" },
                React.createElement('p', null, "Press 'Start' to begin the simulation."),
                React.createElement('p', { className: "text-sm" }, "The event log will populate as time progresses.")
            )
        ),
        sortedEvents.map(event => (
          React.createElement('div', { key: event.id, className: `flex items-start gap-3 p-3 bg-slate-900/50 rounded-md animate-fade-in-short ${event.status === 'awaiting_choice' ? 'border-l-4 border-cyan-500' : ''}` },
            React.createElement('div', { className: "flex-shrink-0 pt-0.5" },
              React.createElement(EventIcon, { type: event.status === 'resolved' ? 'positive' : event.type })
            ),
            React.createElement('div', { className: 'w-full' },
              React.createElement('div', { className: 'flex justify-between items-start' },
                React.createElement('p', { className: "text-sm text-slate-300" }, event.description),
                React.createElement('p', { className: "text-xs text-slate-500 mt-1 whitespace-nowrap" }, `Week ${event.week}`)
              ),
              (event.status === 'awaiting_choice') && (
                React.createElement('p', { className: "text-xs text-cyan-400 font-bold mt-1" }, "DECISION REQUIRED - SIMULATION PAUSED")
              ),
              (event.effects || event.outcome) && (
                    React.createElement('p', { className: "text-xs text-slate-500 mt-1" },
                        Object.entries(event.effects || event.outcome).map(([key, value]) => 
                            React.createElement('span', { key: key, className: `mr-3 ${Number(value) > 0 ? 'text-green-400' : 'text-red-400'}` },
                                `${key.charAt(0).toUpperCase() + key.slice(1)} ${Number(value) > 0 ? '+' : ''}${value}`
                            )
                        )
                    )
                ),
            )
          )
        ))
      )
    )
  );
};

export default UnifiedDashboard;
