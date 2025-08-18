import { GoogleGenAI, Type } from "@google/genai";
import type { ScoutingParams, ScoutingResult, Prospect } from '../types';
import { STAT_METRICS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const prospectSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "Prospect's full name" },
        age: { type: Type.INTEGER, description: "Prospect's age (between 16 and 23)" },
        country: { type: Type.STRING, description: "Prospect's country of origin" },
        backstory: { type: Type.STRING, description: "A creative and compelling backstory for the prospect (2-3 sentences)." },
        stats: {
            type: Type.OBJECT,
            properties: {
                metric1: { type: Type.INTEGER, description: "Value for the first key skill on a 1-99 scale." },
                metric2: { type: Type.INTEGER, description: "Value for the second key skill on a 1-99 scale." },
                metric3: { type: Type.INTEGER, description: "Value for the third key skill on a 1-99 scale." },
                metric4: { type: Type.INTEGER, description: "Value for the fourth key skill on a 1-99 scale." },
            },
            required: ["metric1", "metric2", "metric3", "metric4"]
        },
        potentialRating: { type: Type.INTEGER, description: "A hidden potential rating from 60 to 99." },
        scoutingSuccessChance: { type: Type.NUMBER, description: "The chance (0.0 to 1.0) of this trip successfully discovering this prospect." }
    },
    required: ["name", "age", "country", "backstory", "stats", "potentialRating", "scoutingSuccessChance"]
};


export const simulateScoutingTrip = async (params: ScoutingParams): Promise<ScoutingResult> => {
    const { budget, location, eventType, sport } = params;
    
    const numberToGenerate = Math.max(1, Math.floor(budget / 50000));
    
    const sportMetrics = STAT_METRICS[sport.name] || ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4'];
    
    const dynamicProspectSchema = JSON.parse(JSON.stringify(prospectSchema));
    dynamicProspectSchema.properties.stats.properties.metric1.description = `Value for ${sportMetrics[0]} on a 1-99 scale.`;
    dynamicProspectSchema.properties.stats.properties.metric2.description = `Value for ${sportMetrics[1]} on a 1-99 scale.`;
    dynamicProspectSchema.properties.stats.properties.metric3.description = `Value for ${sportMetrics[2]} on a 1-99 scale.`;
    dynamicProspectSchema.properties.stats.properties.metric4.description = `Value for ${sportMetrics[3]} on a 1-99 scale.`;


    const prompt = `
        Simulate a scouting trip for ${sport.name}.
        - Location: ${location}
        - Event: ${eventType}
        - Budget: $${budget}
        
        Based on these parameters, generate ${numberToGenerate} undiscovered prospect(s) from this region who would be present at such an event.
        The quality and quantity of prospects should be influenced by the budget. A higher budget means a higher chance of finding top-tier talent.
        Ensure the prospects' backstories are creative and fit the sport and location.
        The stats must be realistic integer values between 1 and 99 for a young amateur prospect in ${sport.name}.
        The stat keys must be named 'metric1', 'metric2', 'metric3', 'metric4'.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tripSummary: { type: Type.STRING, description: "A 1-2 sentence summary of the scouting trip's outcome." },
                        discoveredProspects: {
                            type: Type.ARRAY,
                            items: dynamicProspectSchema,
                        },
                    },
                    required: ["tripSummary", "discoveredProspects"]
                },
            },
        });
        
        const resultText = response.text.trim();
        const parsedResult = JSON.parse(resultText);

        const formattedProspects = parsedResult.discoveredProspects.map((p: any) => {
            const stats: Record<string, number> = {};
            stats[sportMetrics[0]] = p.stats.metric1;
            stats[sportMetrics[1]] = p.stats.metric2;
            stats[sportMetrics[2]] = p.stats.metric3;
            stats[sportMetrics[3]] = p.stats.metric4;

            return {
                ...p,
                sport: sport.name,
                stats,
                isSigned: false,
            };
        });

        return {
            ...parsedResult,
            discoveredProspects: formattedProspects,
            successChance: parsedResult.discoveredProspects.length > 0 ? 0.85 : 0.2, // Simplified success chance
        };

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to simulate scouting trip.");
    }
};