
import { initializeApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";

// Tu configuración de Firebase se inyectará aquí automáticamente
// en un entorno de Firebase Hosting o al usar el emulador.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const functions = getFunctions(app);

// Crear una referencia a la función callable
const chatFunction = httpsCallable(functions, 'chat');

/**
 * Envía un mensaje al bot y devuelve la respuesta.
 * @param {string} message - El mensaje a enviar.
 * @returns {Promise<string>} La respuesta del bot.
 */
export const sendMessageToBot = async (message: string) => {
  try {
    const result = await chatFunction({ data: message });
    return result.data as string;
  } catch (error) {
    console.error("Error al llamar a la función de chat:", error);
    return "Lo siento, ha ocurrido un error al contactar al Sensei.";
  }
};
