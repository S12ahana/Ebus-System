import { db } from "./firebase.js";
import { doc, setDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let busRef = null;
let isTrackingStarted = false;
let watchId = null;

window.startTracking = function () {
  const busNo = document.getElementById("busNo").value.trim();
  const type = document.getElementById("type").value.trim();
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!busNo || !source || !destination) {
    alert("Please fill all required fields");
    return;
  }

  if (!navigator.geolocation) {
    alert("Geolocation not supported in this browser");
    return;
  }

  // ✅ Use bus number as UNIQUE document ID
  busRef = doc(db, "liveBuses", busNo);

  // Prevent multiple watchPosition calls
  if (watchId !== null) return;

  watchId = navigator.geolocation.watchPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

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
          { merge: true } // ✅ update instead of duplicate
        );

        // ✅ Show popup ONLY ONCE
        if (!isTrackingStarted) {
          isTrackingStarted = true;
          if (window.showPopup) showPopup();
        }

      } catch (error) {
        console.error("Error updating bus location:", error);
      }
    },
    (error) => {
      alert("Location permission denied. Enable GPS to start tracking.");
      console.error(error);
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000
    }
  );
};
