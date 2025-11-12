// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAi_Oz1N4n-FBNp1z5E1YHbP8FIwOvD16k",
  authDomain: "mk-gpt-ce1c9.firebaseapp.com",
  projectId: "mk-gpt-ce1c9",
  storageBucket: "mk-gpt-ce1c9.firebasestorage.app",
  messagingSenderId: "240401052509",
  appId: "1:240401052509:web:991df2b3930a229856aeb4"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
