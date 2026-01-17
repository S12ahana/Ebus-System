import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDtrmq_KvVFfMfrWQlKSZ4gRb8ua94Rcy8",
  authDomain: "ebus-location-system.firebaseapp.com",
  projectId: "ebus-location-system",
  storageBucket: "ebus-location-system.firebasestorage.app",
  messagingSenderId: "728434485126",
  appId: "1:728434485126:web:97c21829fd3219d5b3ee07",
  measurementId: "G-3KL1YJSYEZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
