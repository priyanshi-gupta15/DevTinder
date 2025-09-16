// src/services/authService.js
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";

export async function signUp({ name, email, password }) {
  
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  // Optional: set displayName
  await updateProfile(userCredential.user, { displayName: name });
  console.log("user signuped");
  
  return userCredential.user;
}

export async function signIn({ email, password }) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
  return userCredential.user;
}

export function logOut() {
  return signOut(auth);
}
