
import { GoogleGenAI, Type } from "@google/genai";
import type { FightInput, GeneratedOutput } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        headlines: {
            type: Type.ARRAY,
            description: "Generate 5-7 catchy, sensationalist headlines for sports news websites.",
            items: { type: Type.STRING }
        },
        socialMediaBuzz: {
            type: Type.ARRAY,
            description: "Simulate 6-8 social media posts reflecting varied fan sentiment (positive, negative, neutral).",
            items: {
                type: Type.OBJECT,
                properties: {
                    username: { type: Type.STRING, description: "A plausible-sounding social media username, e.g., @FightFan23 or @MMA_Insider." },
                    post: { type: Type.STRING, description: "The content of the social media post, limited to 280 characters." },
                    sentiment: { type: Type.STRING, description: "The sentiment of the post: 'positive', 'negative', or 'neutral'." }
                },
                required: ["username", "post", "sentiment"]
            }
        },
        pressConferenceSnippet: {
            type: Type.STRING,
            description: "A short, dramatic, and impactful quote from a fictional post-fight press conference. This should be from a fighter, promoter, or coach."
        },
        scandalNarrative: {
            type: Type.STRING,
            description: "Based on the controversy level, generate a short narrative (2-3 sentences) about a potential scandal or a budding rivalry. If no controversy, state that the event was clean."
        },
        kpis: {
            type: Type.OBJECT,
            description: "Key Performance Indicators reflecting the event's impact.",
            properties: {
                reputationChange: { type: Type.NUMBER, description: "A score from -15 to +15 representing the change in the promoter's reputation." },
                ppvInterestScore: { type: Type.NUMBER, description: "A score from 0 to 100 indicating future PPV or ticket demand." },
                socialReachMultiplier: { type: Type.NUMBER, description: "A multiplier (e.g., 1.2 for 20% increase) for social media reach." },
                scandalImpactScore: { type: Type.NUMBER, description: "A score from 0 (no impact) to 100 (career-ending scandal) based on the controversy." }
            },
            required: ["reputationChange", "ppvInterestScore", "socialReachMultiplier", "scandalImpactScore"]
        }
    },
    required: ["headlines", "socialMediaBuzz", "pressConferenceSnippet", "scandalNarrative", "kpis"]
};

const createPrompt = (inputs: FightInput): string => {
    const winnerName = inputs.winner === 'fighterA' ? inputs.fighterA : (inputs.winner === 'fighterB' ? inputs.fighterB : 'No one (draw)');
    return `
      You are the JGP Hype Engine, a supercharged Media & Reputation simulator for combat sports.
      Your task is to generate realistic media fallout from a fight event.

      **Event Details:**
      - Fighters: ${inputs.fighterA} vs. ${inputs.fighterB}
      - Result: ${winnerName} won by ${inputs.outcome}.
      - Event Size: This was a '${inputs.eventSize}' level event.
      - Controversy Level: ${inputs.controversyLevel}.

      Based on these inputs, generate a complete media and reputation analysis. Be creative, dramatic, and reflect the appropriate tone for the event's scale and controversy.
      Output ONLY a valid JSON object matching the provided schema.
    `;
};

export const generateHype = async (inputs: FightInput): Promise<GeneratedOutput> => {
    try {
        const prompt = createPrompt(inputs);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.9,
            },
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        // Basic validation
        if (!parsedJson.headlines || !parsedJson.socialMediaBuzz || !parsedJson.kpis) {
          throw new Error("Invalid JSON structure received from API.");
        }

        return parsedJson as GeneratedOutput;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate hype. The model may be overloaded or the request was malformed.");
    }
};
