
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDentalTips() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 5 unique and helpful dental health tips for a Kenyan audience. Include tips about local diet if possible.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              tip: { type: Type.STRING }
            },
            required: ["title", "tip"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching AI tips:", error);
    return [
      { title: "Stay Hydrated", tip: "Drink plenty of water to wash away sugars." },
      { title: "Brush Twice", tip: "Brush your teeth at least twice daily." }
    ];
  }
}

export async function generateDentalAdvice(query: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a dental AI assistant for Celestial Dental Centre, answer this query: ${query}. Tagline: #YourSmileMatters`,
      config: {
        systemInstruction: "You are a professional dental advisor. Keep answers concise, friendly, and prioritize seeing a dentist at Celestial Dental Centre branches in Kasarani, Kamakis, or Eldoret."
      }
    });
    return response.text;
  } catch (error) {
    return "Please consult our professional dentists for specific advice.";
  }
}
