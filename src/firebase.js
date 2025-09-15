// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAlph_RViHURgXh6cDyAzE5scQDLXg4oE8",
  authDomain: "devtinder-2a86d.firebaseapp.com",
  projectId: "devtinder-2a86d",
  storageBucket: "devtinder-2a86d.firebasestorage.app",
  messagingSenderId: "645307471827",
  appId: "1:645307471827:web:251989fde9b15317380126",
  measurementId: "G-LXBNPNGE0Y",
};y

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth to use in components
export const auth = getAuth(app);
