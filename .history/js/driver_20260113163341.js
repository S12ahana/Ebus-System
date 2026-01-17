import { db } from "./firebase.js";
import { collection, addDoc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let busRef = null;
let isTrackingStarted = false;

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

  navigator.geolocation.watchPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      try {
        if (!busRef) {
          // First time → create bus record
          busRef = await addDoc(collection(db, "liveBuses"), {
            busNo,
            type,
            source,
            destination,
            lat,
            lng,
            updatedAt: new Date()
          });

          // Show popup only once
          if (!isTrackingStarted) {
            isTrackingStarted = true;
            if (window.showPopup) showPopup();
          }

        } else {
          // Update live location
          await updateDoc(busRef, {
            lat,
            lng,
            updatedAt: new Date()
          });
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
