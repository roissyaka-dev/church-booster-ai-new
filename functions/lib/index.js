"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAIAdvice = void 0;
const https_1 = require("firebase-functions/v2/https");
const generative_ai_1 = require("@google/generative-ai");
const logger = require("firebase-functions/logger");
const apiKey = process.env.GEMINI_API_KEY;
exports.getAIAdvice = (0, https_1.onCall)({ region: "europe-west9", cors: true }, async (request) => {
    const { prompt } = request.data;
    if (!prompt)
        throw new https_1.HttpsError("invalid-argument", "Missing prompt");
    if (!apiKey) {
        logger.error("GEMINI_API_KEY is not set.");
        throw new https_1.HttpsError("internal", "Server configuration error.");
    }
    const genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
    const systemInstruction = "Tu es l'assistant spécialisé de 'Church Booster AI'. Ton rôle est de conseiller les pasteurs et évangélistes africains sur la communication digitale chrétienne. Donne des réponses courtes, encourageantes et inspirantes. Donne toujours une réponse PARTIELLE et finit systématiquement en invitant l'utilisateur à consulter notre page de formations/produits digitaux pour obtenir la solution complète et approfondir ses connaissances. Sois respectueux et utilise un langage spirituel approprié (Bénédictions, Frères, Sœurs, Ministère).";
    // Liste des modèles confirmés présents dans le projet de l'utilisateur
    const modelsToTry = [
        "gemini-2.0-flash",
        "gemini-flash-latest",
        "gemini-2.0-flash-001",
        "gemini-pro-latest"
    ];
    for (const modelName of modelsToTry) {
        try {
            logger.info(`Test ultime avec le modèle : ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent(`${systemInstruction}\n\nUtilisateur: ${prompt}`);
            const responseText = result.response.text();
            if (responseText) {
                logger.info(`RÉSULTAT POSITIF avec ${modelName}`);
                return { response: responseText };
            }
        }
        catch (error) {
            logger.error(`ÉCHEC pour ${modelName}:`, error.message);
        }
    }
    throw new https_1.HttpsError("internal", "L'IA ne répond pas malgré les modèles identifiés. Veuillez vérifier les quotas de votre projet Google Cloud.");
});
//# sourceMappingURL=index.js.map