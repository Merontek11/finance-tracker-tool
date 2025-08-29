import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBTtNcBwiGbfU2K87BMu-Zq8uzURGaF61Y",
    authDomain: "personalfinancetracker-bfc10.firebaseapp.com",
    projectId: "personalfinancetracker-bfc10",
    storageBucket: "personalfinancetracker-bfc10.firebasestorage.app",
    messagingSenderId: "516667125195",
    appId: "1:516667125195:web:e732ba822f18597eff1a4e"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
