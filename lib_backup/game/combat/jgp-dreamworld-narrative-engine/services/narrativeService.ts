import { GoogleGenAI, Type } from "@google/genai";
import type { GameState, StoryEvent, LogEntry } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateSystemInstruction = (gameState: GameState, eventLog: LogEntry[]): string => {
    const logSummary = eventLog.slice(-5).map(e => `[${e.type.toUpperCase()}] ${e.title}`).join('\n');
    
    return `You are the Dreamworld Narrative Engine for a management simulation game with a lucid-dream twist. Your purpose is to create a compelling, branching storyline that reacts to the player's progress.

Current Game State:
- Career Progress: ${gameState.careerProgress}%
- Season Milestone: ${gameState.seasonMilestone}
- Story Progression: ${gameState.storyProgression}%
- Last Player Choice: ${gameState.lastPlayerChoice || 'None'}

Recent Event Log:
${logSummary}

Your Responsibilities:
1.  **Overlay Story Events:** Generate narrative events that fit the current game state.
2.  **Trigger Dream Sequences:** At pivotal moments (e.g., high career progress, championship milestone), trigger dream sequences like flashbacks, surreal lucid paths, intense dream fights, or disorienting time travel events.
3.  **Manage Branching Storylines:** When appropriate, present the player with meaningful choices that have clear consequences.
4.  **Maintain Cohesion:** Ensure the new event logically follows the game state and recent events. Avoid repeating recent event types.

Output a single JSON object that adheres to the provided schema. The narrative should be engaging, slightly mysterious, and fit a neo-futuristic, dream-like aesthetic.`;
};


export const generateStoryEvent = async (gameState: GameState, eventLog: LogEntry[]): Promise<StoryEvent> => {
    try {
        const systemInstruction = generateSystemInstruction(gameState, eventLog);
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Generate the next story event.",
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        eventType: { type: Type.STRING, enum: ['STORY_BEAT', 'DREAM_SEQUENCE', 'CHOICE_POINT', 'HIDDEN_CHALLENGE'] },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        choices: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    text: { type: Type.STRING },
                                    consequence: { type: Type.STRING, description: "A brief hint at the outcome of this choice." }
                                }
                            }
                        },
                        dreamData: {
                            type: Type.OBJECT,
                            properties: {
                                type: { type: Type.STRING, enum: ['flashback', 'lucid_path', 'nightmare', 'dream_fight', 'time_travel'] },
                                mood: { type: Type.STRING },
                                symbolism: { type: Type.STRING }
                            }
                        }
                    }
                }
            }
        });
        
        const jsonText = response.text.trim();
        const parsedEvent: StoryEvent = JSON.parse(jsonText);
        
        // Gemini might return empty choices array, so we clean it up.
        if (parsedEvent.eventType !== 'CHOICE_POINT') {
           delete parsedEvent.choices;
        }
        if (parsedEvent.eventType !== 'DREAM_SEQUENCE') {
            delete parsedEvent.dreamData;
        }

        return parsedEvent;

    } catch (error) {
        console.error("Error generating story event:", error);
        throw new Error("Failed to connect with the Dreamworld. The narrative is currently unstable.");
    }
};