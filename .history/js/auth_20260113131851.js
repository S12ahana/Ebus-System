// auth.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Register function
async function register() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const role = document.getElementById('role').value;

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        // Check if user already exists in Firebase
        const snapshot = await get(child(ref(db), `users`));
        const users = snapshot.exists() ? snapshot.val() : {};
        
        // Check if email already exists
        for (const key in users) {
            if (users[key].email === email) {
                alert('Email already registered. Please login.');
                return;
            }
        }

        // Save new user in Firebase
        const newUserKey = email.replace(/\./g, "_"); // Firebase keys cannot have dots
        await set(ref(db, 'users/' + newUserKey), {
            email: email,
            password: password,
            role: role
        });

        alert('Registration successful! Please login.');
        window.location.href = 'index.html';

    } catch (error) {
        console.error(error);
        alert('Error registering user. Check console.');
    }
}

// Login function (reads from Firebase)
async function login() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const snapshot = await get(child(ref(db), `users`));
        const users = snapshot.exists() ? snapshot.val() : {};

        let foundUser = null;
        for (const key in users) {
            if (users[key].email === email && users[key].password === password) {
                foundUser = users[key];
                break;
            }
        }

        if (foundUser) {
            localStorage.setItem('currentUser', JSON.stringify(foundUser));

            alert('Login successful!');

            if (foundUser.role === 'driver') {
                window.location.href = 'driver.html';
            } else {
                window.location.href = 'user.html';
            }
        } else {
            alert('Invalid credentials.');
        }

    } catch (error) {
        console.error(error);
        alert('Error logging in. Check console.');
    }
}

// Make global
window.register = register;
window.login = login;
