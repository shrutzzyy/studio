
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "studio-537033588-bd349",
  appId: "1:940160822866:web:5fa9b97c22c8b33706398b",
  storageBucket: "studio-537033588-bd349.firebasestorage.app",
  apiKey: "AIzaSyA3mc496deBkNIaCA9ui4VR8z2fYvRoeKM",
  authDomain: "studio-537033588-bd349.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "940160822866",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
