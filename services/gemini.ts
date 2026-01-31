
import { GoogleGenAI, Type } from "@google/genai";
import { CVData } from "../types";

export const enhanceCVWithAI = async (currentData: CVData): Promise<CVData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Eres un experto en reclutamiento ejecutivo. Mejora el siguiente contenido de CV para que suene más profesional y de alto nivel, 
    manteniendo la veracidad de los hechos. Usa un lenguaje de acción y resultados.
    
    Perfil original: ${currentData.profile}
    Experiencia: ${currentData.experience[0].role} en ${currentData.experience[0].company} con logros: ${currentData.experience[0].highlights.join(", ")}
    
    Devuelve un JSON con el perfil mejorado y una lista de logros mejorada para la experiencia.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            improvedProfile: { type: Type.STRING },
            improvedHighlights: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["improvedProfile", "improvedHighlights"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    return {
      ...currentData,
      profile: result.improvedProfile || currentData.profile,
      experience: currentData.experience.map((exp, idx) => idx === 0 ? {
        ...exp,
        highlights: result.improvedHighlights || exp.highlights
      } : exp)
    };
  } catch (error) {
    console.error("Error enhancing CV:", error);
    return currentData;
  }
};
