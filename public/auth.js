import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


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
const db = getFirestore(app);

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}
