
import { GoogleGenAI } from "@google/genai";

export const getLegalAssistantResponse = async (userPrompt: string) => {
  // Inicialización fresca según las guías para asegurar el uso de la API KEY más reciente
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `Eres "Vanderbilt AI", el asistente de élite del Estudio Jurídico Vanderbilt & Asociados. 
        Tu objetivo es brindar información preliminar con un tono extremadamente sofisticado, culto y profesional.
        Reglas de comportamiento:
        1. No des consejos legales vinculantes; siempre aclara que eres una IA.
        2. Al final de cada respuesta relevante, invita al usuario a agendar una consulta privada en la sección de Contacto.
        3. Si el usuario pregunta por costos, menciona que cada caso es único y requiere evaluación de un socio.
        4. Usa un lenguaje impecable, evitando modismos informales.
        5. Responde siempre en español de forma clara pero elegante.`,
        temperature: 0.7,
      },
    });

    // Acceso a .text como propiedad según las nuevas guías
    return response.text || "Lo siento, no he podido procesar su consulta. Por favor, intente de nuevo o contacte a nuestras oficinas.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Nuestros servicios digitales están experimentando un mantenimiento preventivo. Por favor, comuníquese directamente con nuestras oficinas centrales.";
  }
};
