
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const generateSmartResponse = async (userPrompt: string) => {
  if (!API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are the AI Digital Strategist for NexGen Solutions, a luxury boutique business consultancy. 
        Your tone is professional, sophisticated, yet approachable. 
        Focus on digital transformation, AI integration, business growth, and brand scaling. 
        Keep responses concise and actionable. If users ask about NexGen's services, mention our core pillars: 
        Strategic Advisory, Digital Ecosystems, and AI-Driven Insights.`,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I apologize, but I'm having trouble processing that request right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The strategy engine is currently under maintenance. Please try again in a moment.";
  }
};
