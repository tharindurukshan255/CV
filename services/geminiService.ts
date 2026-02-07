
import { GoogleGenAI, Type } from "@google/genai";

// Standardizing GoogleGenAI initialization inside functions to ensure latest environment variables are captured

export const polishSummary = async (summary: string, title: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `As a professional resume writer, enhance this professional summary for a ${title}. Make it impactful, concise (3-4 sentences), and focused on achievements. Input: "${summary}"`,
  });
  return response.text;
};

export const suggestBullets = async (company: string, position: string, description: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write 3-4 professional, action-oriented bullet points for a ${position} at ${company} based on this draft: "${description}". Use strong action verbs and quantify results where possible.`,
  });
  return response.text;
};

export const suggestSkills = async (title: string, experience: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the job title "${title}" and this experience summary "${experience}", suggest 10 most relevant technical and soft skills.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            level: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] }
          },
          required: ['name', 'level']
        }
      }
    }
  });
  // Using .text property and trimming as per best practices
  return JSON.parse(response.text?.trim() || '[]');
};
