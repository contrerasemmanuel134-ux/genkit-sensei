
import { genkit, z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { gemini20Flash } from '@genkit-ai/googleai';
import { onCall } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { enableFirebaseTelemetry } from '@genkit-ai/firebase';

// Habilita la telemetría para observabilidad
enableFirebaseTelemetry();

// Define el secreto para la API Key de Google AI
const googleApiKey = defineSecret("GOOGLE_GENAI_API_KEY");

// Inicializa la instancia de Genkit de forma simple
const ai = genkit({
  plugins: [
    googleAI(),
  ],
});

// Define el flujo principal de Genki-Sensei
export const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    // Llama al modelo de lenguaje para generar una respuesta
    const llmResponse = await ai.generate({
      model: gemini20Flash,
      prompt: `Eres Genki-Sensei. Responde al usuario en español: ${prompt}`,
      config: {
        temperature: 0.2,
      },
    });

    // Devuelve el texto de la respuesta (es una propiedad, no un método)
    return llmResponse.text;
  }
);

// Expone el flujo de Genkit como una Cloud Function llamable
export const chat = onCall({ secrets: [googleApiKey] }, async (request) => {
  const message = request.data.text as string | undefined;

  if (!message) {
    throw new Error('Por favor, proporciona un mensaje de texto.');
  }

  try {
    const response = await chatFlow.run(message);
    return { response };
  } catch (e: any) {
    console.error("Error al ejecutar el flujo:", e);
    throw new Error(`Error en el flujo de Genkit: ${e.message}`);
  }
});
