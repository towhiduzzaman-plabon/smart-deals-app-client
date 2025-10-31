// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDq1keBHN5nDqRCNFZL7EGnYZNES5dZSPw",
  authDomain: "smart-deals-app-b6cf7.firebaseapp.com",
  projectId: "smart-deals-app-b6cf7",
  storageBucket: "smart-deals-app-b6cf7.firebasestorage.app",
  messagingSenderId: "569311965477",
  appId: "1:569311965477:web:2c91d545ff3a4c3db4aacc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);