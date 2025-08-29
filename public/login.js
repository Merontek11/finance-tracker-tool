import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBTtNcBwiGbfU2K87BMu-Zq8uzURGaF61Y",
    authDomain: "personalfinancetracker-bfc10.firebaseapp.com",
    projectId: "personalfinancetracker-bfc10",
    storageBucket: "personalfinancetracker-bfc10.appspot.com", 
    messagingSenderId: "516667125195",
    appId: "1:516667125195:web:e732ba822f18597eff1a4e"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Login failed: " + error.message);
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "dashboard.html";
  }
});
