import { db } from "./firebase.js";
import { collection, getDocs } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.search = async function () {
  result.innerHTML = "";
  const snap = await getDocs(collection(db, "buses"));

  snap.forEach(doc => {
    const b = doc.data();
    if (b.source === src.value && b.destination === dest.value) {
      result.innerHTML += `<li>
        Bus: ${b.busNo} | Type: ${b.type}<br>
        Location: ${b.lat}, ${b.lng}
      </li>`;
    }
  });
};
