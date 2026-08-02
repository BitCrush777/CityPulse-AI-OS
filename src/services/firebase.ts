import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Environment variables configuration for Firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyClSWvGQtenrtiflQTkU9BkSJmNYmGYlT4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "ideathon-project-ef3f1.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "ideathon-project-ef3f1",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "ideathon-project-ef3f1.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "399157683279",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:399157683279:web:c4829909b664297a10f63a",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-6W70GRK5KF"
};

// Initialize Firebase safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Analytics conditionally (supported in browser environments)
export let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export default app;
