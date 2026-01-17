import { db } from "./firebase.js";
import { collection, addDoc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let busDocRef = null;

window.startTracking = function () {
  const busNo = document.getElementById("busNo").value;
  const type = document.getElementById("type").value;
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  if (!busNo || !source || !destination) {
    alert("Fill all fields");
    return;
  }

  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.watchPosition(async (position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    if (!busDocRef) {
      busDocRef = await addDoc(collection(db, "liveBuses"), {
        busNo,
        type,
        source,
        destination,
        lat,
        lng,
        updatedAt: new Date()
      });
    } else {
      await updateDoc(busDocRef, {
        lat,
        lng,
        updatedAt: new Date()
      });
    }
  }, () => {
    alert("Location permission denied");
  });
};
