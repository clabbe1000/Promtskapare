import { GoogleGenAI, Modality } from "@google/genai";
import { getBase64Parts } from '../utils/imageUtils';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePromptFromImage = async (base64Image: string): Promise<string> => {
    try {
        const { mimeType, data } = getBase64Parts(base64Image);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { inlineData: { mimeType, data } },
                    { text: "Describe this image in a detailed, artistic style. This description will be used as a prompt for an AI image generator. Cover the subject, setting, lighting, colors, and overall mood." }
                ]
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error generating prompt:", error);
        throw new Error("Failed to create a prompt. The image may be unsupported or the service is temporarily unavailable.");
    }
};

export const generateImageFromPrompt = async (prompt: string, base64ReferenceImage: string): Promise<string> => {
    try {
        const { mimeType, data } = getBase64Parts(base64ReferenceImage);
        
        const generationPrompt = `Using the provided image as a reference for the person's face, generate a new image based on the following description. It is crucial to maintain the exact facial features and identity of the person from the reference image. Description: "${prompt}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    { text: generationPrompt },
                    { inlineData: { mimeType, data } }
                ]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        
        throw new Error("No image was returned from the generation process.");

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please check your prompt or try again later.");
    }
};

export const enhanceImage = async (base64Image: string, enhancementType: 'enlarge' | 'fix'): Promise<string> => {
    try {
        const { mimeType, data } = getBase64Parts(base64Image);
        
        const enhancementPrompt = enhancementType === 'enlarge' 
            ? "Upscale this image, increasing its resolution and enhancing details without introducing artifacts. Make it sharper and clearer."
            : "Fix any visual artifacts in this image. Improve the overall quality, balance colors, and sharpen details subtly.";

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    { text: enhancementPrompt },
                    { inlineData: { mimeType, data } }
                ]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        
        throw new Error("No image was returned from the enhancement process.");

    } catch (error) {
        console.error("Error enhancing image:", error);
        throw new Error("Failed to enhance image. The service may be busy, please try again.");
    }
};