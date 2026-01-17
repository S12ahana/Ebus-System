import { db } from "./firebase.js";
import { collection, addDoc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let busRef = null;

window.startTracking = function () {
  const busNo = document.getElementById("busNo").value;
  const type = document.getElementById("type").value;
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  if (!busNo || !source || !destination) {
    alert("Fill all fields");
    return;
  }

  navigator.geolocation.watchPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;

    if (!busRef) {
      busRef = await addDoc(collection(db, "liveBuses"), {
        busNo,
        type,
        source,
        destination,
        lat,
        lng,
        updatedAt: new Date()
      });
    } else {
      await updateDoc(busRef, {
        lat,
        lng,
        updatedAt: new Date()
      });
    }
  });
};
