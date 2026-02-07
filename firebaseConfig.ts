import { initializeApp } from "firebase/app";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCFMbsgBq1zB7eOZGqX0T-VVKKgrin8cqs",
    authDomain: "church-booster-ai.firebaseapp.com",
    projectId: "church-booster-ai",
    storageBucket: "church-booster-ai.firebasestorage.app",
    messagingSenderId: "437211615118",
    appId: "1:437211615118:web:8f04d15bd7030d6253dedf",
    measurementId: "G-0ZSVS8QF70"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Functions and export it
export const functions = getFunctions(app, "europe-west9");

// Initialize Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

// Connect to emulator if running locally (Commented out for Production Deployment)
// if (import.meta.env.DEV) {
//     connectFunctionsEmulator(functions, "localhost", 5002);
//     console.log("Connected to Firebase Functions Emulator");
// }
