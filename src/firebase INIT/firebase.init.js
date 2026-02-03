// do not shair this file
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUuXleU60POMxLxQ6t-OT_wOXQYaB5flQ",
  authDomain: "greennest-1fe04.firebaseapp.com",
  projectId: "greennest-1fe04",
  storageBucket: "greennest-1fe04.firebasestorage.app",
  messagingSenderId: "896523015257",
  appId: "1:896523015257:web:2be8d0dccbfafcfc2a0d48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);