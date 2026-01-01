
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const analyzeProposal = async (proposalText: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Analyze the following DAO governance proposal text and provide a structured JSON response. 
  Include:
  1. "summary": A concise 3-sentence executive summary.
  2. "impact": Predicted impact on the protocol ecosystem (High/Medium/Low) with explanation.
  3. "risks": A list of 3 potential risks or downsides.
  4. "score": A confidence score from 1-10 on the proposal's feasibility.

  Proposal Text: ${proposalText}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            impact: { type: Type.STRING },
            risks: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
            score: { type: Type.NUMBER }
          },
          required: ["summary", "impact", "risks", "score"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return null;
  }
};

export const getAIPrediction = async (history: any) => {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const prompt = `Based on these historical governance metrics, predict the participation rate for the next proposal. 
    Metrics: ${JSON.stringify(history)}
    Provide a concise reasoning and a percentage.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        return "Prediction unavailable.";
    }
};
