import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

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

let editId = null;

onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });

  document.getElementById("transactionForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const desc = document.getElementById("description").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    try {
      if (editId) {
        const ref = doc(db, "transactions", editId);
        await updateDoc(ref, { description: desc, amount, type });
        editId = null;
      } else {
        await addDoc(collection(db, "transactions"), {
          uid: user.uid,
          description: desc,
          amount,
          type,
          createdAt: new Date()
        });
      }

      document.getElementById("transactionForm").reset();
      loadTransactions(user.uid);
    } catch (err) {
      alert("Error saving transaction: " + err.message);
    }
  });

  loadTransactions(user.uid);
});

async function loadTransactions(uid) {
  const q = query(collection(db, "transactions"), where("uid", "==", uid));
  const querySnapshot = await getDocs(q);
  const list = document.getElementById("transactionsList");
  list.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  querySnapshot.forEach(docSnap => {
    const data = docSnap.data();
    const item = document.createElement("div");
    item.classList.add("transaction-item");
    item.innerHTML = `
      <strong>${data.description}</strong> - $${data.amount} (${data.type})
      <button onclick="editTransaction('${docSnap.id}', '${data.description}', '${data.amount}', '${data.type}')">Edit</button>
      <button onclick="confirmDelete('${docSnap.id}')">Delete</button>
    `;

    list.appendChild(item);

    if (data.type === "income") totalIncome += data.amount;
    else totalExpense += data.amount;
  });

  document.getElementById("summary").innerHTML = `
    <p><strong>Total Income:</strong> $${totalIncome}</p>
    <p><strong>Total Expenses:</strong> $${totalExpense}</p>
    <p><strong>Balance:</strong> $${(totalIncome - totalExpense).toFixed(2)}</p>
  `;
}


window.editTransaction = (id, desc, amount, type) => {
  document.getElementById("description").value = desc;
  document.getElementById("amount").value = amount;
  document.getElementById("type").value = type;
  editId = id;
};

window.confirmDelete = async (id) => {
  if (confirm("Are you sure you want to delete this transaction?")) {
    try {
      await deleteDoc(doc(db, "transactions", id));
      const user = auth.currentUser;
      if (user) loadTransactions(user.uid);
    } catch (err) {
      alert("Error deleting transaction: " + err.message);
    }
  }
};
