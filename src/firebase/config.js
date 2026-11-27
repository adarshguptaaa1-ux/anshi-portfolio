
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAH4IoOg2IVDtbZNx8W0JtcCRYrshOXT8",
  authDomain: "anshi-portfolio.firebaseapp.com",
  projectId: "anshi-portfolio",
  storageBucket: "anshi-portfolio.firebasestorage.app",
  messagingSenderId: "825692806902",
  appId: "1:825692806902:web:e63b792020a1059567d6d7",
  measurementId: "G-26LE1HZZCD",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const analytics = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export default app;
