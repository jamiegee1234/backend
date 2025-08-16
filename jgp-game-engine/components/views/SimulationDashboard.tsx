import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PlayIcon, PauseIcon, CalendarIcon } from './Icons';
import UnifiedDashboard from './UnifiedDashboard';
import DecisionModal from './DecisionModal';

const SIM_TICK_MS = 1000; // 1 second per week
const clamp01 = (x) => Math.max(0, Math.min(100, x));
const makeDecisionEvent = (personaId, week) => {
  return {
    id: crypto.randomUUID(),
    type: "decision",
    status: "queued",
    prio: 0,
    week: week,
    description: "A lucrative endorsement offer has appeared.",
    payload: {
      title: "Lucrative Endorsement Offer",
      description: "A fast-fashion brand offers a big cheque for a multi-week campaign, but their image is questionable and could hurt your brand.",
      options: [
        { id:"accept", label:"Accept (Big Payout, Brand Risk)", odds:0.6, preview: { money: 25000, brand: -4, fame: +3, fatigue: +10 } },
        { id:"decline", label:"Decline (Protect Brand)", odds:1.0, preview: { brand: +3 } },
        { id:"negotiate", label:"Negotiate (Less Risk, Less Reward)", odds:0.5, preview: { money: 12000, brand: -1, fame:+1, fatigue: +5 } }
      ],
      cooldownWeeks: 6,
      tags: ["endorsement","brand"]
    }
  };
};

const SimulationDashboard = ({ fighter }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [week, setWeek] = useState(1);
  const [events, setEvents] = useState([]);
  const [persona, setPersona] = useState(fighter);
  const [activeDecision, setActiveDecision] = useState(null);
  const eventLogRef = useRef(null);

  const personaWeeklyUpdate = useCallback((p) => {
    const newPersona = { ...p };
    // Fame drifts towards 50 based on brand
    const fameDrift = ((newPersona.brand ?? 50) - 50) / 100;
    newPersona.stats.fame = clamp01((newPersona.stats.fame ?? 20) + fameDrift);
    // Fatigue recovers
    newPersona.fatigue = Math.max(0, (newPersona.fatigue ?? 0) - 8);

    // Financials update
    newPersona.finances.netWorth += (newPersona.finances.weeklyIncome - newPersona.finances.weeklyExpenses);
    const netIncome = newPersona.finances.weeklyIncome - newPersona.finances.weeklyExpenses;
    newPersona.finances.cashRunway = (netIncome <= 0) ? Math.floor(newPersona.finances.netWorth / Math.abs(netIncome)) : Infinity;
    
    return newPersona;
  }, []);

  const handleTick = useCallback(() => {
    // 1. Process queued events
    const eventToProcess = events.find(e => e.status === 'queued' && e.week <= week);
    if (eventToProcess) {
      if (eventToProcess.type === 'decision') {
        eventToProcess.status = 'awaiting_choice';
        setActiveDecision(eventToProcess);
        setIsPaused(true); // Pause the simulation
        setEvents(prev => [...prev]); // Force re-render
        return; // Stop processing for this tick
      }
      // Handle other event types here in the future
      eventToProcess.status = 'done';
    }

    // 2. Weekly persona updates
    setPersona(p => personaWeeklyUpdate(p));
    
    // 3. Randomly schedule a new decision event
    if (Math.random() < 0.25) {
      const decisionEvent = makeDecisionEvent(persona.name, week + Math.ceil(Math.random() * 4)); // Schedule 1-4 weeks out
      setEvents(prev => [...prev, decisionEvent].sort((a, b) => a.week - b.week));
    }

    // 4. Advance time
    setWeek(w => w + 1);

  }, [events, week, persona.name, personaWeeklyUpdate]);


  useEffect(() => {
    if (isRunning && !isPaused) {
      const intervalId = setInterval(handleTick, SIM_TICK_MS);
      return () => clearInterval(intervalId);
    }
  }, [isRunning, isPaused, handleTick]);

  useEffect(() => {
    if (eventLogRef.current) {
        eventLogRef.current.scrollTop = 0;
    }
  }, [events]);
  
  const handleDecision = (optionId) => {
    if (!activeDecision) return;

    const chosenOption = activeDecision.payload.options.find(o => o.id === optionId);
    if (!chosenOption) return;
    
    // Resolve outcome
    const success = Math.random() <= chosenOption.odds;
    const outcome = { ...chosenOption.preview };
    
    // Apply effects to persona
    setPersona(p => {
        const newP = { ...p };
        const newStats = { ...p.stats };
        
        if (outcome.money) newP.finances.netWorth += outcome.money;
        if (outcome.fame) newStats.fame = clamp01(newStats.fame + outcome.fame);
        if (outcome.brand) newP.brand = clamp01(newP.brand + outcome.brand);
        if (outcome.fatigue) newP.fatigue = clamp01(newP.fatigue + outcome.fatigue);

        return { ...newP, stats: newStats };
    });

    // Update event log
    const resolvedEvent = {
        ...activeDecision,
        status: 'resolved',
        chosen: optionId,
        success,
        outcome
    };
    
    const otherEvents = events.filter(e => e.id !== activeDecision.id);
    setEvents([resolvedEvent, ...otherEvents].sort((a, b) => b.week - a.week));

    // Unpause simulation
    setActiveDecision(null);
    setIsPaused(false);
  };
  
  const toggleSimulation = () => {
    if (isRunning) { // If running, we are pausing it
        setIsPaused(true);
        setIsRunning(false);
    } else { // If not running, we are starting it
        setIsPaused(false);
        setIsRunning(true);
    }
  };

  return (
    React.createElement('section', { id: "simulation", className: "my-16 md:my-24 animate-fade-in" },
      React.createElement('div', { className: "text-center mb-12" },
        React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-cyan-300 tracking-widest uppercase" }, "Simulation Controller"),
        React.createElement('p', { className: "max-w-2xl mx-auto text-slate-400 mt-4" },
          "The engine's core is now active. This is the central nervous system, managing time and generating events for your active prospect: ",
          React.createElement('span', { className: "font-bold text-white" }, fighter.name),
          "."
        )
      ),

      React.createElement('div', { className: "max-w-5xl mx-auto" },
        React.createElement('div', { className: "p-4 mb-4 flex flex-col sm:flex-row justify-between items-center bg-slate-900/40 border border-slate-700/50 rounded-lg" },
          React.createElement('div', { className: "flex items-center gap-4" },
            React.createElement('button',
              {
                onClick: toggleSimulation,
                className: `flex items-center gap-2 text-white font-bold py-2 px-4 rounded-full transition-colors ${isRunning && !isPaused ? 'bg-green-600 hover:bg-green-500' : 'bg-slate-700 hover:bg-slate-600'}`,
                'aria-label': isRunning && !isPaused ? 'Pause simulation' : 'Start simulation'
              },
              isRunning && !isPaused ? React.createElement(PauseIcon) : React.createElement(PlayIcon),
              React.createElement('span', null, isRunning && !isPaused ? 'Running' : (isPaused ? 'Paused' : 'Start'))
            )
          ),
          React.createElement('div', { className: "flex items-center gap-2 text-slate-300 font-orbitron mt-4 sm:mt-0 text-xl" },
            React.createElement(CalendarIcon),
            React.createElement('span', null, `Week ${week}`)
          )
        ),
        
        React.createElement(UnifiedDashboard, { fighter: persona, week: week, events: events, eventLogRef: eventLogRef }),
        React.createElement(DecisionModal, { open: !!activeDecision, event: activeDecision, onPick: handleDecision })
      )
    )
  );
};

export default SimulationDashboard;
