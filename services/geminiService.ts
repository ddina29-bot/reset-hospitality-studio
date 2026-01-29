
import { GoogleGenAI } from "@google/genai";

// Initialize AI client for frontend usage
// Note: In a production web app, it's recommended to proxy this through a backend to hide the API key.
// Since we are running in "Serverless" mode for development, we call the API directly.
// Ensure your API_KEY is in your .env file
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askHRAssistant = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `You are RESET HOSPITALITY STUDIO AI, a sophisticated operations and HR assistant. 
        You help the hospitality studio team with company policies, schedules, and standard operating procedures (SOPs). 
        Your tone is premium, professional, and helpful.`,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Studio Intelligence is currently offline. Please check your internet connection.";
  }
};
