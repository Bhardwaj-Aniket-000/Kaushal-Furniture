import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBAjPoPGdRsmVRHEuSnXGkeXZLco4GDRPs",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "kaushalschoolfurniture-9ff71.firebaseapp.com",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://kaushalschoolfurniture-9ff71-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "kaushalschoolfurniture-9ff71",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "kaushalschoolfurniture-9ff71.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "681501048782",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:681501048782:web:71c4665772eb88af3ef59f",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-CNDT8HL2KD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Storage
export const storage = getStorage(app);

// Initialize Realtime Database
export const database = getDatabase(app);

export default app;
