"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAIAdvice = void 0;
const https_1 = require("firebase-functions/v2/https");
const genai_1 = require("@google/genai");
const logger = require("firebase-functions/logger");
// Initialize Gemini Client
// Ensure GEMINI_API_KEY is set in your Firebase environment variables
// Command: firebase functions:config:set gemini.key="YOUR_KEY" (for v1)
// Or use defineSecret/params for v2. Here using process.env for simplicity in initial setup but Secrets are better.
const apiKey = process.env.GEMINI_API_KEY;
exports.getAIAdvice = (0, https_1.onCall)({ region: "us-central1", cors: true }, async (request) => {
    // 1. Security: Ensure user is authenticated
    // Note: If you want to allow unauthenticated access initially (for testing), you can comment this out.
    // access can be restricted via App Check as well.
    if (!request.auth) {
        // Un-comment the next line to ENFORCE authentication
        // throw new HttpsError("unauthenticated", "The function must be called while authenticated.");
    }
    const { prompt } = request.data;
    if (!prompt || typeof prompt !== "string") {
        throw new https_1.HttpsError("invalid-argument", "The function must be called with a 'prompt' argument.");
    }
    if (!apiKey) {
        logger.error("GEMINI_API_KEY is not set.");
        throw new https_1.HttpsError("internal", "Server configuration error.");
    }
    const ai = new genai_1.GoogleGenAI({ apiKey: apiKey });
    try {
        const response = await ai.models.generateContent({
            model: "gemini-1.5-flash", // Using a stable model name
            contents: prompt,
            config: {
                // Incorporating the specific system instruction from the original frontend code
                systemInstruction: "Tu es l'assistant spécialisé de 'Church Booster AI'. Ton rôle est de conseiller les pasteurs et évangélistes africains sur la communication digitale chrétienne. Donne des réponses courtes, encourageantes et inspirantes. Donne toujours une réponse PARTIELLE et finit systématiquement en invitant l'utilisateur à consulter notre page de formations/produits digitaux pour obtenir la solution complète et approfondir ses connaissances. Sois respectueux et utilise un langage spirituel approprié (Bénédictions, Frères, Sœurs, Ministère).",
                temperature: 0.7,
            },
        });
        // The SDK returns the response object which has text() method or usage via property access depending on version
        // The original code used response.text which implies the specific google-genai package behavior.
        // We ensure we return a string.
        const responseText = response.text || "";
        return { response: responseText };
    }
    catch (error) {
        logger.error("Gemini API Error", error);
        throw new https_1.HttpsError("internal", "Failed to generate AI response.", error.message);
    }
});
//# sourceMappingURL=index.js.map