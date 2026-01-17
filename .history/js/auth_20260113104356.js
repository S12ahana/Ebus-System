import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, getDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.register = async function () {
  const emailVal = document.getElementById("email").value;
  const passwordVal = document.getElementById("password").value;
  const roleVal = document.getElementById("role")?.value || "user";

  const userCred = await createUserWithEmailAndPassword(
    auth,
    emailVal,
    passwordVal
  );

  await setDoc(doc(db, "users", userCred.user.uid), {
    email: emailVal,
    role: roleVal
  });

  alert("Registration Successful");
};

window.login = async function () {
  const emailVal = document.getElementById("email").value;
  const passwordVal = document.getElementById("password").value;

  const userCred = await signInWithEmailAndPassword(
    auth,
    emailVal,
    passwordVal
  );

  const snap = await getDoc(doc(db, "users", userCred.user.uid));
  const role = snap.data().role;

  if (role === "admin") location.href = "admin.html";
  else if (role === "driver") location.href = "driver.html";
  else location.href = "user.html";
};
