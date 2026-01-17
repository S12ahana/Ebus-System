import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, getDoc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.register = async function () {
  const email = email.value;
  const password = password.value;
  const role = document.getElementById("role").value;

  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "users", userCred.user.uid), { email, role });

  alert("Registered Successfully");
};

window.login = async function () {
  const userCred = await signInWithEmailAndPassword(auth, email.value, password.value);
  const snap = await getDoc(doc(db, "users", userCred.user.uid));

  const role = snap.data().role;
  if (role === "admin") location.href = "admin.html";
  else if (role === "driver") location.href = "driver.html";
  else location.href = "user.html";
};
