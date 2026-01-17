import { db } from "./firebase.js";
import { doc, setDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let watchId = null;
let isTrackingStarted = false;

window.startTracking = function () {
  const busNo = document.getElementById("busNo").value.trim();
  const type = document.getElementById("type").value.trim();
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!busNo || !source || !destination) {
    alert("Fill all required fields");
    return;
  }

  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  // 🔐 ONE DOCUMENT PER BUS
  const busRef = doc(db, "liveBuses", busNo);

  // 🛑 Prevent multiple tracking starts
  if (watchId !== null) return;

  watchId = navigator.geolocation.watchPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      try {
        await setDoc(
          busRef,
          {
            busNo,
            type,
            source,
            destination,
            lat,
            lng,
            updatedAt: new Date()
          },
          { merge: true } // 🔁 UPDATE, NOT CREATE
        );

        if (!isTrackingStarted) {
          isTrackingStarted = true;
          if (window.showPopup) showPopup();
        }

      } catch (err) {
        console.error("Firestore update failed:", err);
      }
    },
    (error) => {
      alert("GPS permission required");
      console.error(error);
    },
    {
      enableHighAccuracy: true
    }
  );
};

