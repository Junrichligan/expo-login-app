// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAMXiMtiOo0nvTtvauBE1exmAbW6jEE5X0",
  authDomain: "expo-login-app-d3418.firebaseapp.com",
  projectId: "expo-login-app-d3418",
  storageBucket: "expo-login-app-d3418.firebasestorage.app",
  messagingSenderId: "755360599291",
  appId: "1:755360599291:web:44671cf02084904f50745e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);
