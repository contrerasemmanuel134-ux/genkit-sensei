"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chat = exports.chatFlow = void 0;
const genkit_1 = require("genkit");
const googleai_1 = require("@genkit-ai/googleai");
const googleai_2 = require("@genkit-ai/googleai");
const https_1 = require("firebase-functions/v2/https");
const params_1 = require("firebase-functions/params");
const firebase_1 = require("@genkit-ai/firebase");
// Habilita la telemetría para observabilidad
(0, firebase_1.enableFirebaseTelemetry)();
// Define el secreto para la API Key de Google AI
const googleApiKey = (0, params_1.defineSecret)("GOOGLE_GENAI_API_KEY");
// Inicializa la instancia de Genkit de forma simple
const ai = (0, genkit_1.genkit)({
    plugins: [
        (0, googleai_1.googleAI)(),
    ],
});
// Define el flujo principal de Genki-Sensei
exports.chatFlow = ai.defineFlow({
    name: 'chatFlow',
    inputSchema: genkit_1.z.string(),
    outputSchema: genkit_1.z.string(),
}, async (prompt) => {
    // Llama al modelo de lenguaje para generar una respuesta
    const llmResponse = await ai.generate({
        model: googleai_2.gemini20Flash,
        prompt: `Eres Genki-Sensei. Responde al usuario en español: ${prompt}`,
        config: {
            temperature: 0.2,
        },
    });
    // Devuelve el texto de la respuesta (es una propiedad, no un método)
    return llmResponse.text;
});
// Expone el flujo de Genkit como una Cloud Function llamable
exports.chat = (0, https_1.onCall)({ secrets: [googleApiKey] }, async (request) => {
    const message = request.data.text;
    if (!message) {
        throw new Error('Por favor, proporciona un mensaje de texto.');
    }
    try {
        const response = await exports.chatFlow.run(message);
        return { response };
    }
    catch (e) {
        console.error("Error al ejecutar el flujo:", e);
        throw new Error(`Error en el flujo de Genkit: ${e.message}`);
    }
});
//# sourceMappingURL=chat.js.map