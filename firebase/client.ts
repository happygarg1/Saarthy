import { initializeApp,getApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAkIYU8n8e6Uzf9jJ3pD6OFFOg-6Cy4P5w",
  authDomain: "saarthy-interview.firebaseapp.com",
  projectId: "saarthy-interview",
  storageBucket: "saarthy-interview.firebasestorage.app",
  messagingSenderId: "1099376771831",
  appId: "1:1099376771831:web:6aed76dc09b3ac4b8f89f2",
  measurementId: "G-XDL5DJXLS6"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig):getApp();
export const auth=getAuth(app);
export const db=getFirestore(app);