// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjW8t5SRdNJlz31stNbVjHx4jIo-h6TAA",
  authDomain: "auth-eb11d.firebaseapp.com",
  projectId: "auth-eb11d",
  storageBucket: "auth-eb11d.firebasestorage.app",
  messagingSenderId: "1024559753747",
  appId: "1:1024559753747:web:4cc1e4c5f438e2bd752de6",
  measurementId: "G-037ZEBRB1W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();