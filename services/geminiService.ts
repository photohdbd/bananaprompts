
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Executes a Gemini function with an automatic key rotation strategy.
 * It iterates through the provided key pool and the system environment key.
 */
async function executeGeminiWithRotation(keyPool: string[], fn: (ai: GoogleGenAI) => Promise<any>) {
  // Combine user-provided keys from DB/Pool and the system environment key
  // Prioritize the pool keys as they are the ones specifically provided for rotation.
  const availableKeys = [...(keyPool || []), process.env.API_KEY].filter(Boolean) as string[];

  if (availableKeys.length === 0) {
    throw new Error("No API Credentials available. Please configure API keys in Admin Settings.");
  }

  let lastError: any = null;

  for (let i = 0; i < availableKeys.length; i++) {
    const key = availableKeys[i];
    try {
      // Guidelines: Must initialize using a named parameter: new GoogleGenAI({ apiKey: key }).
      const ai = new GoogleGenAI({ apiKey: key });
      return await fn(ai);
    } catch (error: any) {
      lastError = error;
      
      // The SDK error might be a string or an object with a message or status
      let errorMessage = "";
      if (typeof error === 'string') {
        errorMessage = error.toLowerCase();
      } else if (error && typeof error.message === 'string') {
        errorMessage = error.message.toLowerCase();
      } else if (error && error.error && typeof error.error.message === 'string') {
        errorMessage = error.error.message.toLowerCase();
      }

      // Detect status codes from the error string or structured object
      const isRateLimit = errorMessage.includes("429") || errorMessage.includes("too many requests") || errorMessage.includes("quota exceeded") || errorMessage.includes("resource_exhausted");
      const isInvalidKey = errorMessage.includes("403") || errorMessage.includes("invalid") || errorMessage.includes("unauthorized") || errorMessage.includes("not found");
      const isServiceUnavailable = errorMessage.includes("503") || errorMessage.includes("service unavailable");

      // If it's a key-related issue and we have more keys, rotate
      if ((isRateLimit || isInvalidKey || isServiceUnavailable) && i < availableKeys.length - 1) {
        console.warn(`Key Rotation: Key #${i + 1} failed (${errorMessage.substring(0, 100)}...). Trying Key #${i + 2}...`);
        continue; 
      }

      // If it's a non-retriable error (e.g., safety block) or we're out of keys, throw it
      if (errorMessage.includes("safety") || errorMessage.includes("blocked")) {
        throw new Error("The AI blocked this content due to safety filters. Please try a different prompt.");
      }

      // If we've reached the last key and it still fails
      if (i === availableKeys.length - 1) {
        if (isRateLimit) {
          throw new Error("All API keys have exhausted their quota (Rate Limit 429). Please try again in a few minutes.");
        }
        throw error;
      }
    }
  }

  throw lastError || new Error("All configured API keys failed or were rate-limited.");
}

/**
 * Refines a text prompt using Gemini with key rotation support.
 */
export async function generateAIPrompt(subject: string, style: string, keyPool: string[] = []) {
  return await executeGeminiWithRotation(keyPool, async (ai) => {
    // Guidelines: Use 'gemini-3-pro-preview' for complex text tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a professional AI prompt engineer. Create a high-quality, descriptive prompt for the following subject: "${subject}" in the style of "${style}". Your output MUST be in JSON format with 'prompt' and 'negativePrompt' keys.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING, description: "Highly descriptive image generation prompt" },
            negativePrompt: { type: Type.STRING, description: "Elements to avoid in the image" }
          },
          required: ["prompt", "negativePrompt"]
        }
      }
    });

    try {
      // Guidelines: Access the .text property directly (it is not a method).
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (e) {
      return { 
        prompt: `${subject} in ${style} style, cinematic masterpiece, 8k resolution.`,
        negativePrompt: "low quality, blurry, distorted features, text, watermark."
      };
    }
  });
}

/**
 * Generates an image based on a prompt with key rotation support.
 */
export async function generateAIImage(prompt: string, base64Image?: string, keyPool: string[] = []) {
  return await executeGeminiWithRotation(keyPool, async (ai) => {
    // Guidelines: Use 'gemini-2.5-flash-image' for general image generation.
    const model = 'gemini-2.5-flash-image'; 
    const parts: any[] = [];

    if (base64Image) {
      const [mimeInfo, data] = base64Image.split(',');
      const mimeType = mimeInfo.split(':')[1].split(';')[0];
      parts.push({
        inlineData: { data, mimeType }
      });
      parts.push({ text: `Modify this reference image based on: ${prompt}. Maintain high artistic quality.` });
    } else {
      parts.push({ text: `Generate a photorealistic image: ${prompt}. Cinematic lighting, intricate textures, professional color grading.` });
    }

    // Guidelines: Call generateContent for image generation with nano banana series models.
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        imageConfig: { aspectRatio: "1:1" }
      }
    });

    // Handle empty candidates (sometimes happens on safety triggers without a clear error message)
    if (!response.candidates || response.candidates.length === 0) {
       throw new Error("AI refused to generate this image (Safety block or empty response). Try a different prompt.");
    }

    // Guidelines: Iterate through candidates and parts to find the image part.
    const contentParts = response.candidates[0].content.parts;
    for (const part of contentParts) {
      if (part.inlineData) {
        const base64EncodeString: string = part.inlineData.data;
        const mimeType = part.inlineData.mimeType || 'image/png';
        return `data:${mimeType};base64,${base64EncodeString}`;
      } else if (part.text) {
        console.debug("Model responded with text instead of image:", part.text);
      }
    }
    
    throw new Error("No image data was found in the AI response. Try refining your prompt.");
  });
}
