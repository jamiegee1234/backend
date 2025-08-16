import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  // In this playground, process.env.API_KEY is automatically provided.
  console.warn("API_KEY is not set. Using a placeholder. This will fail if not in a configured environment.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateGameConceptWithAI = async (genre: string, theme: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a creative and compelling game concept. The game should be in the "${genre}" genre with a "${theme}" theme. Provide a catchy name and a short, exciting description for the game.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "The catchy and unique name for the game." },
            description: { type: Type.STRING, description: "A brief, one-paragraph description of the game concept." },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error generating game concept with AI:", error);
    throw new Error("Failed to generate AI game concept.");
  }
};

export const getAIHelpResponse = async (history: ChatMessage[], latestPrompt: string) => {
  try {
    // Note: The 'history' feature of the chat API is not directly used here.
    // Instead, we can build context from the 'history' array if needed.
    // For simplicity, this example just uses the latest prompt. A more advanced
    // implementation would concatenate the history into the contents.
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: latestPrompt,
       config: {
        systemInstruction: "You are an expert game development assistant for the JGP Engine. Provide clear, concise, and helpful answers to questions about coding, game design, debugging, and asset creation. When providing code examples, use javascript or pseudocode.",
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error getting AI help response:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
};