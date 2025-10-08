// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBk7gT7V2O02EPo8e9froOweaadUcMFLO0",
  authDomain: "question-form-59a1a.firebaseapp.com",
  databaseURL: "https://question-form-59a1a-default-rtdb.firebaseio.com",
  projectId: "question-form-59a1a",
  storageBucket: "question-form-59a1a.firebasestorage.app",
  messagingSenderId: "215968107459",
  appId: "1:215968107459:web:f09a15be41a6254f1a0b76",
  measurementId: "G-DP9W4KFTNF"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
