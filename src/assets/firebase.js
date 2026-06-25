import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <--- Make sure this is here

const firebaseConfig = {
  apiKey: "AIzaSyBWfaigaGFQcrgvkGH...", 
  authDomain: "vivek-gym-landing.firebaseapp.com",
  projectId: "vivek-gym-landing",
  storageBucket: "vivek-gym-landing.firebasestorage.app",
  messagingSenderId: "707915736575",
  appId: "1:707915736575:web:b6df7...",
  measurementId: "G-XFT88W2156"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// FIXED: This line initializes and EXPORTS 'db' so JoinForm can find it!
export const db = getFirestore(app);