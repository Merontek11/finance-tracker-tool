import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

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

const signupForm = document.getElementById('signup-form');
signupForm.addEventListener('submit', async (event) => {
  event.preventDefault(); 

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log("User created successfully:", user);
    
    alert("Account created successfully!");
    window.location.href = "dashboard.html"; 
  } catch (error) {
    console.error("Error creating account: ", error.message);
    alert("Error: " + error.message); 
  }
});
