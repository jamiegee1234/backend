
import React from 'react';
import type { GeneratedOutput, FightInput } from '../types';
import { KpiDashboard } from './KpiDashboard';
import { HeadlineCard } from './HeadlineCard';
import { SocialBuzzCard } from './SocialBuzzCard';
import { InfoCard } from './InfoCard';
import { MegaphoneIcon, ChatBubbleBottomCenterTextIcon, ArrowDownTrayIcon } from './icons';

interface OutputDashboardProps {
  output: GeneratedOutput;
  promoterReputation: number;
  fightInput: FightInput;
}

export const OutputDashboard: React.FC<OutputDashboardProps> = ({ output, promoterReputation, fightInput }) => {
  const handleDownload = () => {
    if (!output || !fightInput) return;

    const { headlines, socialMediaBuzz, pressConferenceSnippet, scandalNarrative, kpis } = output;
    
    const winnerName = fightInput.winner === 'fighterA' ? fightInput.fighterA : (fightInput.winner === 'fighterB' ? fightInput.fighterB : 'Draw');

    const reportContent = `
# JGP Hype Engine Report
## Event: ${fightInput.fighterA} vs. ${fightInput.fighterB}
---

### Event Summary
- **Winner:** ${winnerName}
- **Outcome:** ${fightInput.outcome}
- **Event Size:** ${fightInput.eventSize}
- **Controversy:** ${fightInput.controversyLevel}

---

### Key Performance Indicators (KPIs)
- **Promoter Reputation:** ${promoterReputation} (${kpis.reputationChange >= 0 ? '+' : ''}${kpis.reputationChange})
- **PPV Interest Score:** ${kpis.ppvInterestScore} / 100
- **Social Reach Multiplier:** x${kpis.socialReachMultiplier.toFixed(1)}
- **Scandal Impact Score:** ${kpis.scandalImpactScore} / 100

---

### Top Headlines
${headlines.map(h => `- ${h}`).join('\n')}

---

### Social Media Buzz
${socialMediaBuzz.map(p => `
- @${p.username} (${p.sentiment}): "${p.post}"`).join('')}

---

### Press Conference Snippet
> "${pressConferenceSnippet}"

---

### Scandal & Rivalry Narrative
> ${scandalNarrative}
    `;

    const blob = new Blob([reportContent.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `JGP-Hype-Report_${fightInput.fighterA.replace(/ /g, '_')}_vs_${fightInput.fighterB.replace(/ /g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-xl md:text-2xl font-bold text-white">Media Fallout Analysis</h2>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 py-2 px-4 border border-blue-500 rounded-md shadow-sm text-sm font-medium text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-900 transition-all duration-300"
        >
          <ArrowDownTrayIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Download Report</span>
        </button>
      </div>

      <KpiDashboard kpis={output.kpis} promoterReputation={promoterReputation} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <HeadlineCard headlines={output.headlines} />
        <SocialBuzzCard posts={output.socialMediaBuzz} />
        <InfoCard 
          title="Press Conference Snippet"
          icon={<ChatBubbleBottomCenterTextIcon className="h-6 w-6 text-blue-400" />}
          content={output.pressConferenceSnippet} 
        />
        <InfoCard 
          title="Scandal & Rivalry Narrative"
          icon={<MegaphoneIcon className="h-6 w-6 text-blue-400" />}
          content={output.scandalNarrative}
        />
      </div>
    </div>
  );
};
