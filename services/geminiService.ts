
import { GoogleGenAI } from "@google/genai";

export async function generateMoodboardImage(prompt: string): Promise<string | null> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Maak een inspirerende moodboard afbeelding voor een poster ontwerp met het thema: ${prompt}. Focus op kleuren, textuur en sfeer.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Fout bij het genereren van de afbeelding:", error);
  }
  return null;
}
