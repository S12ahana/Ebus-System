// auth.js (Firebase v9 only)

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, set, get, child }
from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// ✅ USE SAME PROJECT DETAILS
const firebaseConfig = {
  apiKey: "AIzaSyDtrmq_KvVFfMfrWQlKSZ4gRb8ua94Rcy8",
  authDomain: "ebus-location-system.firebaseapp.com",
  databaseURL: "https://ebus-location-system-default-rtdb.firebaseio.com",
  projectId: "ebus-location-system",
  storageBucket: "ebus-location-system.appspot.com",
  messagingSenderId: "728434485126",
  appId: "1:728434485126:web:97c21829fd3219d5b3ee07"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ================= REGISTER =================
async function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  if (!email || !password || !role) {
    alert("Fill all fields");
    return;
  }

  const userId = email.replace(/\./g, "_");

  try {
    await set(ref(db, "users/" + userId), {
      email,
      password,
      role
    });

    alert("Registered successfully!");
    window.location.href = "index.html";
  } catch (error) {
    console.error("Firebase Error:", error);
    alert("Registration failed");
  }
}

// ================= LOGIN =================
async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const userId = email.replace(/\./g, "_");

  try {
    const snapshot = await get(child(ref(db), "users/" + userId));

    if (snapshot.exists() && snapshot.val().password === password) {
      const user = snapshot.val();
      localStorage.setItem("currentUser", JSON.stringify(user));

      if (user.role === "driver") {
        window.location.href = "driver.html";
      } else {
        window.location.href = "user.html";
      }
    } else {
      alert("Invalid credentials");
    }
  } catch (error) {
    console.error(error);
    alert("Login failed");
  }
}

// ✅ Expose functions to HTML
window.register = register;
window.login = login;
