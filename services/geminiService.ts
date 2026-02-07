import { httpsCallable } from "firebase/functions";
import { functions } from "../firebaseConfig";

export const getAIAdvice = async (prompt: string) => {
  try {
    // Reference the 'getAIAdvice' Cloud Function we created
    const getAdviceFunction = httpsCallable<{ prompt: string }, { response: string }>(functions, 'getAIAdvice');

    // Call the function securely
    const result = await getAdviceFunction({ prompt });

    // Return the text response from the backend
    return result.data.response;
  } catch (error) {
    console.error("Firebase Function Error:", error);
    return "Une erreur technique est survenue. Veuillez réessayer plus tard.";
  }
};