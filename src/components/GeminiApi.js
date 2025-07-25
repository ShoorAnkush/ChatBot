
// GeminiApi.js
import { GoogleGenAI } from "@google/genai";

// Initialize with your real API key (don’t hardcode in production)
const ai = new GoogleGenAI({ apiKey: "AIzaSyDDG90KL0n8IfyNmoUQEj2EnxOv-ySlsD4" });

export async function getGeminiReply(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    return response.text; // this is the generated text reply
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't process that request.";
  }
}
