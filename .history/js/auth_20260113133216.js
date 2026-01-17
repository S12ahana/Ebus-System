// auth.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, set, get, child } 
from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

/* 🔹 REPLACE WITH YOUR REAL FIREBASE CONFIG */
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

/* ================= REGISTER ================= */
async function register() {
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();
    const role = document.getElementById("role")?.value;

    if (!email || !password) {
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

        alert("Registered successfully! Please login.");
        window.location.href = "index.html";
    } catch (error) {
        console.error("Firebase Error:", error);
        alert("Registration failed");
    }
}

/* ================= LOGIN ================= */
async function login() {
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();

    if (!email || !password) {
        alert("Fill all fields");
        return;
    }

    const userId = email.replace(/\./g, "_");

    try {
        const snapshot = await get(child(ref(db), "users/" + userId));

        if (snapshot.exists() && snapshot.val().password === password) {
            const user = snapshot.val();
            localStorage.setItem("currentUser", JSON.stringify(user));

            alert("Login successful!");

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

/* 🔥 expose to HTML */
window.register = register;
window.login = login;
