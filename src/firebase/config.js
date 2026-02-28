// ============================================================
// FIREBASE CONFIGURATION
// Replace the placeholder values below with your real Firebase
// credentials from the Firebase Console (console.firebase.google.com)
// ============================================================

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_PROJECT_ID.appspot.com",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "YOUR_APP_ID",
// };

const firebaseConfig = {
  apiKey: "AIzaSyCWKvxPsVxO1ZjacBwMHN97LWIiyGk7Ktg",
  authDomain: "dear-diary-d0116.firebaseapp.com",
  projectId: "dear-diary-d0116",
  storageBucket: "dear-diary-d0116.firebasestorage.app",
  messagingSenderId: "700326508941",
  appId: "1:700326508941:web:2bc85b038dfef9545925c4",
  measurementId: "G-ZYNPB1WY70"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
