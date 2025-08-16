import { GoogleGenAI, Type } from "@google/genai";
import { GloryFighter } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. Using a placeholder. This will fail if not in a configured environment.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateFighterProfile = async (): Promise<GloryFighter> => {
  try {
    const textModel = "gemini-2.5-flash";
    const imageModel = "imagen-3.0-generate-002";

    const textPromise = ai.models.generateContent({
      model: textModel,
      contents: "Generate a unique and compelling profile for a new boxing prospect. Include their full name, age (between 18-24), nationality, a brief but engaging backstory, their boxing style (e.g., 'Slugger', 'Out-boxer', 'Counter-puncher'), two clear strengths, and one clear weakness. Also provide initial stats for fame, stamina, technique, and power (all between 20-60).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            age: { type: Type.INTEGER },
            nationality: { type: Type.STRING },
            backstory: { type: Type.STRING },
            style: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            stats: {
              type: Type.OBJECT,
              properties: {
                fame: { type: Type.INTEGER },
                stamina: { type: Type.INTEGER },
                technique: { type: Type.INTEGER },
                power: { type: Type.INTEGER },
              },
            },
          },
        },
      },
    });

    const fighterData = JSON.parse((await textPromise).text);

    const imagePromise = ai.models.generateImages({
        model: imageModel,
        prompt: `Professional studio portrait of a young, athletic ${fighterData.nationality} male boxer. Intense, focused expression. Cinematic, dramatic lighting. Photorealistic.`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    const base64ImageBytes: string = (await imagePromise).generatedImages[0].image.imageBytes;
    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

    return {
        ...fighterData,
        portraitUrl: imageUrl,
        careerStage: "Prospect",
        finances: {
            netWorth: 5000,
            weeklyIncome: 500,
            weeklyExpenses: 350,
            cashRunway: Math.floor(5000 / (350 - 500)) || Infinity,
        },
        brand: 30,
        fatigue: 10,
        injuryRisk: 5,
    };

  } catch (error) {
    console.error("Error generating fighter profile with AI:", error);
    throw new Error("Failed to generate AI fighter profile.");
  }
};

export const askQuestion = async (query: string): Promise<{text: string, sources: any[]}> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are G.M., the AI guide for the Glory Management game engine. Answer the following question about the engine or the concept of managing celebrity careers in a game: "${query}"`,
            config: {
                tools: [{googleSearch: {}}],
            },
        });
        
        const text = response.text;
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        
        return { text, sources };

    } catch (error) {
        console.error("Error asking question with AI:", error);
        throw new Error("Failed to get a response from G.M.");
    }
}
