import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBcCNqu3XnOwVrHeSXhJ1jUzbz8ZYkHSpo",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "agrofarm-1cb84.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "agrofarm-1cb84",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "agrofarm-1cb84.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "213082811999",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:213082811999:web:11482ea00873b4599cb5ea"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);