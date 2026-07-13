import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD7zwFoxuTvQZFuvwzKJa3IDEHMA2_CYAA",
  authDomain: "superzener-1007c.firebaseapp.com",
  projectId: "superzener-1007c",
  storageBucket: "superzener-1007c.firebasestorage.app",
  messagingSenderId: "1061196812970",
  appId: "1:1061196812970:web:7eae97eb2a0b1744a6f6d3",
  measurementId: "G-88GYPPT3HP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;