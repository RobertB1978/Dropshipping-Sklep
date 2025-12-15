import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Safely initialize the client only when needed to prevent crashes if env is missing during pure UI render tests
const getAiClient = () => {
    if (!apiKey) {
        console.warn("API Key not found. Mocking AI response.");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export const generateProductDescription = async (productName: string, features: string[]): Promise<string> => {
    const ai = getAiClient();
    
    if (!ai) {
        return new Promise(resolve => setTimeout(() => resolve(`(AI Mock) Experience the premium quality of ${productName}. Designed for excellence, it features ${features.join(', ')}. Perfect for the modern professional.`), 1000));
    }

    try {
        const prompt = `
        You are a high-end e-commerce copywriter. 
        Write a compelling, SEO-friendly product description (max 80 words) for a product named "${productName}".
        Key features: ${features.join(', ')}.
        Tone: Luxurious, trustworthy, professional.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text || "Description generation failed.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Could not generate description at this time.";
    }
};
